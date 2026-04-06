const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { query } = require('../config/database');

// 调用真实的AI识别功能
const recognizeMenu = async (imagePath, uploadId, restaurantId, windowNumber) => {
  return new Promise((resolve, reject) => {
    try {
      console.log('Node cwd:', process.cwd());
      console.log('imagePath:', imagePath);
      console.log('resolved:', path.resolve(imagePath));
      // 调用Python脚本进行AI识别
      const pythonProcess = spawn('python3', [
        path.join(__dirname, 'request.py'),
        path.resolve(imagePath)
      ], {
        cwd: process.cwd(), // 在项目根目录运行
        stdio: ['pipe', 'pipe', 'pipe']
      });

      let stdout = '';
      let stderr = '';

      pythonProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      pythonProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      pythonProcess.on('close', async (code) => {
        try {
          if (code !== 0) {
            throw new Error(`Python script failed with code ${code}: ${stderr}`);
          }

          // 解析Python脚本的输出，找到保存的结果文件
          const imageName = path.parse(imagePath).name;
          const projectRoot = path.join(__dirname, '..');
          const dataDir = path.join(projectRoot, 'results');

          // 查找最新生成的JSON文件
          let resultFiles = [];
          
          try {
            // 在results目录中查找
            const files = fs.readdirSync(dataDir);
            resultFiles = files.filter(file =>
              file.startsWith(`parsed_${imageName}_`) && file.endsWith('.json')
            );
          } catch (error) {
            console.warn('Error reading results directory:', error.message);
          }

          if (resultFiles.length === 0) {
            throw new Error('No parsed result file found');
          }

          // 按时间倒序排序
          resultFiles.sort().reverse();
          const latestResultFile = path.join(dataDir, resultFiles[0]);
          const resultContent = fs.readFileSync(latestResultFile, 'utf-8');
          const parsedData = JSON.parse(resultContent);

          // 解析识别结果
          const recognitionResult = parseRecognitionResult(parsedData, restaurantId, windowNumber);

          // 将识别到的餐厅和菜品插入数据库
          await saveRecognitionResults(recognitionResult, uploadId);

          resolve(recognitionResult);

        } catch (error) {
          console.error('Error processing recognition result:', error);
          reject(error);
        }
      });

      pythonProcess.on('error', (error) => {
        console.error('Failed to start Python process:', error);
        reject(error);
      });

    } catch (error) {
      reject(error);
    }
  });
};

// 解析AI识别结果
const parseRecognitionResult = (parsedData, providedRestaurantId, windowNumber) => {
  try {
    // 假设parsedData的结构如下：
    // {
    //   "店名": "餐厅名称",
    //   "菜品": [
    //     {"名称": "菜品名", "价格": "价格文本"},
    //     ...
    //   ]
    // }

    const restaurant = {
      id: normalizeRestaurantId(providedRestaurantId),
      name: parsedData.店名 || parsedData.restaurant_name || "未知餐厅",
      window_number: normalizeWindowNumber(windowNumber || parsedData.window_number || "未知")
    };

    const dishes = [];
    const dishList = (Array.isArray(parsedData.菜品) && parsedData.菜品)
      || (Array.isArray(parsedData.菜品列表) && parsedData.菜品列表)
      || (Array.isArray(parsedData.菜品及价格) && parsedData.菜品及价格)
      || (Array.isArray(parsedData.dishes) && parsedData.dishes)
      || [];

    for (const dish of dishList) {
      const priceInfo = parsePrice(dish.价格 || dish.price || "0");
      const dishName = (dish.名称 || dish.品类 || dish.name || dish.title || "未知菜品").toString();

      dishes.push({
        name: dishName,
        price: priceInfo.price,
        min_price: priceInfo.minPrice,
        max_price: priceInfo.maxPrice,
        original_price_text: dish.价格 || dish.price || "",
        confidence: dish.confidence || 0.9
      });
    }

    return {
      restaurant,
      dishes,
      raw_data: parsedData
    };

  } catch (error) {
    console.error('Error parsing recognition result:', error);
    throw new Error('Failed to parse AI recognition result');
  }
};

const normalizeRestaurantId = (value) => {
  if (value === undefined || value === null || value === '') return null;
  const parsed = Number.parseInt(String(value), 10);
  return Number.isFinite(parsed) ? parsed : null;
};

const normalizeWindowNumber = (value) => {
  if (value === undefined || value === null || value === '') return null;
  const text = String(value).trim();
  if (!text || text === '未知') return null;
  return text;
};

// 解析价格文本
const parsePrice = (priceText) => {
  if (!priceText || typeof priceText !== 'string') {
    return { price: 0, minPrice: 0, maxPrice: 0 };
  }

  // 使用正则表达式提取价格
  const priceRegex = /(\d+\.?\d*)/g;
  const matches = priceText.match(priceRegex);

  if (!matches) {
    return { price: 0, minPrice: 0, maxPrice: 0 };
  }

  const prices = matches.map(m => parseFloat(m)).sort((a, b) => a - b);

  return {
    price: prices[0], // 使用最低价作为主要价格
    minPrice: prices[0],
    maxPrice: prices[prices.length - 1]
  };
};

// 保存识别结果到数据库
const saveRecognitionResults = async (recognitionResult, uploadId) => {
  let client;
  try {
    client = await require('../config/database').getClient();

    let restaurantId = normalizeRestaurantId(recognitionResult?.restaurant?.id);
    const restaurantName = (recognitionResult?.restaurant?.name || '').trim() || '未知餐厅';
    const windowNumber = normalizeWindowNumber(recognitionResult?.restaurant?.window_number);

    // 说明：不要在这里开启事务。
    // 该函数是“尽力写库”，以前用了 BEGIN 但遇到任意 SQL 失败会导致事务进入 aborted，
    // 之后所有语句都变成 25P02，并且如果没 ROLLBACK 还会把连接带回池里，污染后续请求。

    // 如果没有提供餐厅ID，尝试按 name/window_number 查找；找不到再插入（带默认 floor）。
    if (!restaurantId) {
      if (restaurantName !== '未知餐厅') {
        try {
          const lookup = windowNumber
            ? await client.query(
                'SELECT id FROM restaurants WHERE name = $1 AND window_number = $2 LIMIT 1',
                [restaurantName, windowNumber]
              )
            : await client.query(
                'SELECT id FROM restaurants WHERE name = $1 LIMIT 1',
                [restaurantName]
              );

          if (lookup.rows.length > 0) {
            restaurantId = lookup.rows[0].id;
          }
        } catch (error) {
          console.warn('Failed to lookup restaurant:', error.message);
        }

        if (!restaurantId) {
          try {
            // floor 在部分数据库 schema 中是 NOT NULL（且 1-2），这里给一个保守默认值 1。
            // 如果你希望更准确，建议前端在上传时传 restaurant_id。
            const insertResult = await client.query(
              `INSERT INTO restaurants (name, floor, window_number)
               VALUES ($1, $2, $3)
               RETURNING id`,
              [restaurantName, 1, windowNumber]
            );
            restaurantId = insertResult.rows[0].id;
          } catch (error) {
            console.warn('Failed to insert restaurant:', error.message);
          }
        }
      }
    }

    // 插入/更新菜品（逐条 best-effort）
    if (restaurantId && Array.isArray(recognitionResult?.dishes)) {
      for (const dish of recognitionResult.dishes) {
        const dishName = (dish?.name || '').trim() || '未知菜品';
        const parsedPrice = Number.parseFloat(dish?.price);
        const normalizedPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;

        try {
          const updateResult = await client.query(
            `UPDATE dishes
             SET price = $3,
                 updated_at = CURRENT_TIMESTAMP
             WHERE restaurant_id = $1 AND name = $2`,
            [restaurantId, dishName, normalizedPrice]
          );

          if (updateResult.rowCount === 0) {
            await client.query(
              `INSERT INTO dishes (restaurant_id, name, price)
               VALUES ($1, $2, $3)`,
              [restaurantId, dishName, normalizedPrice]
            );
          }
        } catch (error) {
          console.warn(`Failed to upsert dish ${dishName}:`, error.message);
        }
      }
    }

  } catch (error) {
    // 注意：这里不要吞掉“原始错误上下文”。25P02 通常只是后续症状。
    console.error('Database operation failed (saveRecognitionResults):', error);
  } finally {
    if (client) {
      client.release();
    }
  }
};

module.exports = {
  recognizeMenu
};
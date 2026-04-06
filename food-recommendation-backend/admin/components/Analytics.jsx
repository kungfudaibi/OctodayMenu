import React, { useEffect, useState } from 'react';
import { Box, H1, Text, Table, TableRow, TableCell } from '@adminjs/design-system';
import { ApiClient } from 'adminjs';

const Analytics = () => {
  const [data, setData] = useState({ restaurants: [], dishes: [], error: null });
  const [loading, setLoading] = useState(true);
  const api = new ApiClient();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getPage({ pageName: 'Analytics' });
        setData(res?.data?.data || {});
      } catch (e) {
        setData({ error: '无法加载分析数据' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <Box variant="container">
      <H1>数据分析</H1>
      <Text mt="lg" mb="xl">最近新增记录（Top 10）。可按需扩展为更丰富的报表或图表。</Text>

      {loading ? (
        <Text>加载中...</Text>
      ) : data?.error ? (
        <Text color="danger">{data.error}</Text>
      ) : (
        <>
          <Box mt="xl">
            <H1>餐厅（最新10条）</H1>
            <Table>
              <thead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>名称</TableCell>
                  <TableCell>位置</TableCell>
                </TableRow>
              </thead>
              <tbody>
                {(data.restaurants || []).map((r) => (
                  <TableRow key={`r-${r.id}`}>
                    <TableCell>{r.id}</TableCell>
                    <TableCell>{r.name}</TableCell>
                    <TableCell>{r.location}</TableCell>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </Box>

          <Box mt="xl">
            <H1>菜品（最新10条）</H1>
            <Table>
              <thead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>名称</TableCell>
                  <TableCell>餐厅ID</TableCell>
                </TableRow>
              </thead>
              <tbody>
                {(data.dishes || []).map((d) => (
                  <TableRow key={`d-${d.id}`}>
                    <TableCell>{d.id}</TableCell>
                    <TableCell>{d.name}</TableCell>
                    <TableCell>{d.restaurant_id}</TableCell>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Analytics;

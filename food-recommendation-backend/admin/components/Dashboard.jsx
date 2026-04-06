import React, { useEffect, useState } from 'react';
import { Box, H1, Text, Table, TableRow, TableCell } from '@adminjs/design-system';
import { ApiClient } from 'adminjs';

const Dashboard = () => {
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);
  const api = new ApiClient();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.getDashboard();
        setMeta(res?.data?.meta || {});
      } catch (e) {
        setMeta({ error: '无法加载仪表盘数据' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <Box variant="container">
      <H1>管理后台总览</H1>
      <Text mt="lg" mb="lg">欢迎来到 Octoday Menu 管理后台。这里展示关键数据与快捷入口。</Text>

      {loading ? (
        <Text>加载中...</Text>
      ) : meta.error ? (
        <Text color="danger">{meta.error}</Text>
      ) : (
        <Box mt="xl">
          <H1>数据概览</H1>
          <Table>
            <thead>
              <TableRow>
                <TableCell>指标</TableCell>
                <TableCell>数值</TableCell>
              </TableRow>
            </thead>
            <tbody>
              <TableRow>
                <TableCell>餐厅数量</TableCell>
                <TableCell>{meta.restaurantCount ?? '-'}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>菜品数量</TableCell>
                <TableCell>{meta.dishCount ?? '-'}</TableCell>
              </TableRow>
            </tbody>
          </Table>
        </Box>
      )}
    </Box>
  );
};

export default Dashboard;

'use client';

import {
  Box,
  Container,
  Tabs,
  Table,
  Title,
  Text,
  Paper,
  Stack,
  Group,
} from '@mantine/core';
import { FaUserGraduate, FaBriefcase, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function CareerSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="xl" py="xl" px="md">
        <Container size="md">
        <Paper shadow="md" radius="md" p="lg" withBorder>
          <Stack align="center" gap="md">
            <Group gap="xs">
              <Title order={2} size="h1" className="text-[24px] sm:text-[36px]">
                選べるキャリアの型
              </Title>
            </Group>

            <Tabs defaultValue="intern" w="100%">
              <Tabs.List grow>
                <Tabs.Tab value="intern">
                  <Group gap={6}>
                    <FaUserGraduate size={16} />
                    インターン
                  </Group>
                </Tabs.Tab>
                <Tabs.Tab value="fulltime">
                  <Group gap={6}>
                    <FaBriefcase size={16} />
                    正社員
                  </Group>
                </Tabs.Tab>
                <Tabs.Tab value="parttime">
                  <Group gap={6}>
                    <FaClock size={16} />
                    パートタイム
                  </Group>
                </Tabs.Tab>
              </Tabs.List>

              <Tabs.Panel value="intern" pt="md">
                <Table
                  variant="vertical"
                  layout="fixed"
                  withTableBorder
                  stickyHeader
                >
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Th w={140} style={{ whiteSpace: 'nowrap' }}>
                        タイプ
                      </Table.Th>
                      <Table.Td>インターン</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Th>内容例</Table.Th>
                      <Table.Td>
                        <>
                          週3〜5／営業・SNS・人事などから選択
                          <br />
                          ／成果報酬制度あり
                        </>
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </Tabs.Panel>

              <Tabs.Panel value="fulltime" pt="md">
                <Table
                  variant="vertical"
                  layout="fixed"
                  withTableBorder
                  stickyHeader
                >
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Th w={140} style={{ whiteSpace: 'nowrap' }}>
                        タイプ
                      </Table.Th>
                      <Table.Td>正社員（新卒）</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Th>内容例</Table.Th>
                      <Table.Td>
                        <>
                          事業責任者候補／新規事業開発も可能
                          <br />
                          将来的な起業支援・経済圏移動も含む
                        </>
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </Tabs.Panel>

              <Tabs.Panel value="parttime" pt="md">
                <Table
                  variant="vertical"
                  layout="fixed"
                  withTableBorder
                  stickyHeader
                >
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Th w={140} style={{ whiteSpace: 'nowrap' }}>
                        タイプ
                      </Table.Th>
                      <Table.Td>パートタイム</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Th>内容例</Table.Th>
                      <Table.Td>
                        <>
                          時短勤務／リモート可
                          <br />
                          家庭や副業との両立支援制度あり
                        </>
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </Tabs.Panel>
            </Tabs>
          </Stack>

          <Text size="xs" c="dimmed" mt="lg">
            ※ タブで切り替え可
          </Text>
        </Paper>
        </Container>
      </Box>
    </MotionDiv>
  );
}

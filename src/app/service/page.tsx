'use client';

import { Container, Title, Timeline, Text, Box, Grid, Stack, Divider, rem } from '@mantine/core';
import { FaBuilding, FaRocket, FaUsers, FaGlobeAsia } from 'react-icons/fa';
import ParticlesBackground from '../components/ui/ParticlesBackground';

const companyInfo = [
  { label: '会社名', value: '株式会社Dot.A' },
  { label: '設立', value: '2018年6月8日' },
  { label: '資本金', value: '20,000,000 JPY' },
  { label: '代表者', value: '代表取締役社長CEO 柴崎 航貴' },
  {
    label: '事業内容',
    value:
      '人材育成事業、人材紹介事業、人材派遣事業、通信事業、メーカー事業、メディア事業',
  },
  { label: '取引銀行', value: '三井住友銀行' },
  { label: '人材派遣許可番号', value: '004-180517131-4053' },
  { label: '職業紹介許可番号', value: '003-180525131-0021' },
  { label: 'お問い合わせ', value: 'koki.shibasaki@dota.business' },
];

export default function CompanyHistoryTimeline() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="lg" py="xl">
        <Box px="md">
          <Title order={2} size="h1" mb="xs">
            History
          </Title>
          <Text c="dimmed" mb="md">沿革</Text>

          <Timeline active={4} bulletSize={40} lineWidth={6}>
            <Timeline.Item
              title={<Text fw={700} size="xl">設立</Text>}
              bullet={
                <Box
                  w="100%"
                  h="100%"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 6, // ← ここで余白を確保
                  }}
                >
                  <FaBuilding size={24} />
                </Box>
              }
              lineVariant="solid"
            >
              <Text size="lg" mt={6}>
                2018年 株式会社Dot.A 設立
              </Text>
            </Timeline.Item>

            <Timeline.Item
              title={<Text fw={700} size="xl">サービスA開始</Text>}
              bullet={
                <Box
                  w="100%"
                  h="100%"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 6,
                  }}
                >
                  <FaRocket size={24} />
                </Box>
              }
              lineVariant="solid"
            >
              <Text size="lg" mt={6}>
                2019年 自社サービスAをローンチ
              </Text>
            </Timeline.Item>

            <Timeline.Item
              title={<Text fw={700} size="xl">社員数10名突破</Text>}
              bullet={
                <Box
                  w="100%"
                  h="100%"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 6,
                  }}
                >
                  <FaUsers size={24} />
                </Box>
              }
              lineVariant="solid"
            >
              <Text size="lg" mt={6}>
                2020年 チームが拡大
              </Text>
            </Timeline.Item>

            <Timeline.Item
              title={<Text fw={700} size="xl">海外展開</Text>}
              bullet={
                <Box
                  w="100%"
                  h="100%"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 6,
                  }}
                >
                  <FaGlobeAsia size={24} />
                </Box>
              }
              lineVariant="solid"
            >
              <Text size="lg" mt={6}>
                2022年 アジア圏にサービスを展開
              </Text>
            </Timeline.Item>
          </Timeline>
        </Box>

        <Box mt="lg" px="md">
          <Grid gutter="xl" mt="xl">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Title order={2} size="h1">
                Information
              </Title>
              <Text c="dimmed" size="sm" mt="xs">
                情報
              </Text>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 8 }}>
              <Stack gap={0}>
                {companyInfo.map((item, i) => (
                  <Box key={item.label}>
                    <Box py="md">
                      <Grid>
                        <Grid.Col span={{ base: 12, md: 4 }}>
                          <Text c="gray.6" fw={500}>
                            {item.label}
                          </Text>
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, md: 8 }}>
                          <Text>{item.value}</Text>
                        </Grid.Col>
                      </Grid>
                    </Box>
                    {i !== companyInfo.length - 1 && <Divider color="gray.3" />}
                  </Box>
                ))}
                
                <Box py="md">
                  <Grid>
                    <Grid.Col span={{ base: 12, md: 4 }}>
                      <Text c="gray.6" fw={500}>
                        電話番号
                      </Text>
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 8 }}>
                      <Stack gap={4}>
                        <Text>
                          大阪本社
                          <br />
                          06–7709–2890
                        </Text>
                        <Text>
                          東京支社
                          <br />
                          03–5770–2250（10:00 – 19:00）
                        </Text>
                      </Stack>
                    </Grid.Col>
                  </Grid>
                </Box>
              </Stack>
            </Grid.Col>
          </Grid>
        </Box>

        <Box mt="lg" px="md">
          {/* 大阪本社 */}
          <Grid gutter="xl" align="start" mb="xl">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Box>
                <Title order={2} size="h1" c="black" mb="xs">
                  大阪本社
                </Title>
                <Text size="sm" c="gray.6" mb="xs">
                  OSAKA HEAD OFFICE
                </Text>
                <Text size="sm">
                  大阪府大阪市北区角田町1-12 阪急ファイブアネックスビル10階
                </Text>
              </Box>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 8 }}>
              <Box
                component="iframe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.701034051801!2d135.4949144757429!3d34.66225247293347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e76d8333c359%3A0x667d68d1b2bfe275!2z44CSNTU2LTAwMTYg5aSn6Ziq5bqc5aSn6Ziq5biC5rWq6YCf5Yy65YWD55S677yS5LiB55uu77yR4oiS77yYIOS8iuWLoueUsOODk-ODqyA1MDI!5e0!3m2!1sja!2sjp!4v1738496487954!5m2!1sja!2sjp"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  width: '100%',
                  height: rem(400),
                  borderRadius: rem(8),
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                  border: 'none',
                }}
              />
            </Grid.Col>
          </Grid>

          {/* 東京支社 */}
          <Grid gutter="xl" align="start">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Box>
                <Title order={2} size="h1" c="black" mb="xs">
                  東京支社
                </Title>
                <Text size="sm" c="gray.6" mb="xs">
                  TOKYO BRANCH
                </Text>
                <Text size="sm">
                  東京都渋谷区神南1-19-11 パークウェースクエア2 4階
                </Text>
              </Box>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 8 }}>
              <Box
                component="iframe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.3821913965685!2d139.68605427578822!3d35.692211472583665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018f2d59d6ee517%3A0x1dbadf7952858094!2z44K744Oz44OI44Op44Or44OR44O844Kv44K_44Ov44O8IOODqeODu-ODiOOCpeODvOODq-aWsOWuvw!5e0!3m2!1sja!2sjp!4v1738496570604!5m2!1sja!2sjp"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  width: '100%',
                  height: rem(400),
                  borderRadius: rem(8),
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                  border: 'none',
                }}
              />
            </Grid.Col>
          </Grid>
        </Box>
      </Container>
    </>
  );
}

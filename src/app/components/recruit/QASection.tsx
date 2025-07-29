'use client';

import { Accordion, Box, Card, Container, Group, Stack, Title } from '@mantine/core';
import { FaQuestionCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const qaList = [
  {
    question: 'インターンに応募するために必要なスキルはありますか？',
    answer:
      '必須のスキルはありませんが、積極的に学ぶ姿勢を重視しています。営業やSNS運用の経験があれば活かせます。',
  },
  {
    question: '週何日から働けますか？',
    answer:
      '週2日から参加可能です。学業との両立も応援していますので、柔軟なスケジュールで働けます。',
  },
  {
    question: 'フルリモートでの勤務は可能ですか？',
    answer:
      '原則オフィス出社を推奨していますが、業務内容によってはリモート勤務も相談可能です。',
  },
  {
    question: 'インターンから正社員登用のチャンスはありますか？',
    answer:
      'あります。実際に多くのメンバーがインターンから正社員、さらにはマネージャーとして活躍しています。',
  },
];

export default function QASection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" py="xl" px="md">
        <Container size="md">
          <Card padding="xl" radius="md" withBorder shadow="sm">
            <Stack gap="lg">
              <Group justify="center" gap="xs">
                <FaQuestionCircle size={28} />
                <Title order={2} size="h1">よくある質問（FAQ）</Title>
              </Group>

              <Accordion
                transitionDuration={200}
                chevronPosition="right"
                variant="contained"
              >
                {qaList.map((qa, index) => (
                  <Accordion.Item value={`qa-${index}`} key={index}>
                    <Accordion.Control>{qa.question}</Accordion.Control>
                    <Accordion.Panel>{qa.answer}</Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Stack>
          </Card>
        </Container>
      </Box>
    </MotionDiv>
  );
}

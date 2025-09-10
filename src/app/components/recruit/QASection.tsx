'use client';

import { Accordion, Box, Card, Container, Group, Stack, Title, Text } from '@mantine/core';
import { FaQuestionCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const qaList = [
  {
    question: 'Q1. この会社ではどんなことをしているんですか？',
    answer:
      "A. 私たちは「営業」や「マーケティング」といった実際の仕事を通して、学生が社会に出たときに役立つスキルを育てる活動をしています。\nただアルバイトをするのではなく、社会人と同じ環境で働くことで、将来の就職活動やキャリアに直結する実践的な経験を積むことができます。",
  },
  {
    question: 'Q2. バイトとインターン両立できますか？',
    answer:
      'A. できます！実際に所属している学生の約8割がバイトと両立しています。',
  },
  {
    question: 'Q3. インターンに参加すると何が得られますか？',
    answer:
      "A. 大きく分けて「実務経験」「社会人基礎力」「仲間」の3つです。\n•実務経験：営業やSNSマーケティングを実際に担当することで、自分の強みを発見できます。\n•社会人基礎力：報連相や目標達成の習慣など、社会人になってから必ず役立つ力を身につけられます。\n•仲間：同世代の挑戦する学生たちと切磋琢磨でき、就活や将来につながる人脈も広がります。",
  },
  {
    question: 'Q4. 学生はどのくらい在籍していますか？',
    answer:
      "A. 約80人が所属しています。\n大学は早慶から大東文化大学まで幅広く、1〜3年生が多く在籍しています。",
  },
  {
    question: 'Q5. インターンから正社員登用のチャンスはありますか？',
    answer:
      'A. もちろんあります。',
  },
  {
    question: 'Q6. リモートワークは可能ですか？',
    answer:
      'A. はい、可能です。',
  },
  {
    question: 'Q7. 週何日から働けますか？',
    answer:
      'A. 週2日から働けます。',
  },
  {
    question: 'Q8. どんな人が向いていますか？',
    answer:
      "A. 「何か挑戦してみたい」「今の大学生活に+αでやりがいや達成感が欲しい」──そんな気持ちがある人なら大丈夫です！\nスキルや経験はゼロからスタートしても、しっかりサポートするので安心してください。",
  },
  {
    question: 'Q9. 1,2年生からでも参加できますか？',
    answer:
      " もちろん大歓迎です！実際に1年生・2年生から参加しているメンバーもたくさんいます。\n最初はみんな未経験からのスタートなので、学年や経験は関係ありません。\n「早いうちから成長したい」「何かに挑戦してみたい」という気持ちがあれば大丈夫です！",
  },
  {
    question: 'Q10. パソコンスキルや資格を持っていなくても大丈夫ですか？',
    answer:
      "A. 全く問題ありません！特別なスキルや資格がなくても参加できます。\n実際にほぼ全員の学生が未経験からのスタートです。\n「挑戦してみたい」「成長したい」という気持ちがあれば、ゼロからサポートするので安心してください。",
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
                <Title order={2} size="h1" className="text-[24px] sm:text-[36px]">よくある質問（FAQ）</Title>
              </Group>

              <Accordion
                transitionDuration={200}
                chevronPosition="right"
                variant="contained"
              >
                {qaList.map((qa, index) => (
                  <Accordion.Item value={`qa-${index}`} key={index}>
                    <Accordion.Control>{qa.question}</Accordion.Control>
                    <Accordion.Panel>
                      <Text style={{ whiteSpace: 'pre-line' }}>
                        {qa.answer}
                      </Text>
                    </Accordion.Panel>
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

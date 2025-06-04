'use client';

import {
  Box,
  Button,
  Checkbox,
  Container,
  Group,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import { PERSIAN_PINK } from '../constants/colors';

export default function ContactForm() {
  const form = useForm({
    initialValues: {
      name: '',
      furigana: '',
      company: '',
      phone: '',
      email: '',
      message: '',
      agreed: false,
    },

    validate: {
      name: (value) => (value ? null : '必須項目です'),
      furigana: (value) => (value ? null : '必須項目です'),
      phone: (value) => (value ? null : '必須項目です'),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'メールアドレスが不正です'),
      message: (value) => (value ? null : '必須項目です'),
      agreed: (value) => (value ? null : 'プライバシーポリシーに同意してください'),
    },
  });

  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="sm" py="xl">
        <Stack gap="xs" align="center">
          <Title order={1} size="64px">
            Contact
          </Title>
          <Text size="lg" fw={600}>
            お問い合わせ
          </Text>
          <Text c="dimmed" ta="center" maw={480}>
            株式会社Dot.Aに関するお問い合わせ・ご質問は下記よりご連絡ください。
          </Text>
        </Stack>

        <Box
          component="form"
          onSubmit={form.onSubmit(() => alert('送信処理へ'))}
          mt="xl"
          p="xl"
          bg="white"
          style={{
            borderRadius: 12,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
        >
          <Stack>
            <TextInput label="お名前" withAsterisk {...form.getInputProps('name')} />
            <TextInput label="フリガナ" withAsterisk {...form.getInputProps('furigana')} />
            <TextInput label="法人名" {...form.getInputProps('company')} />
            <TextInput label="電話番号" withAsterisk {...form.getInputProps('phone')} />
            <TextInput label="メールアドレス" withAsterisk {...form.getInputProps('email')} />
            <Textarea
              label="お問い合わせ内容"
              rows={8}
              withAsterisk
              {...form.getInputProps('message')}
            />
            <Checkbox
              label="プライバシーポリシーに同意する"
              {...form.getInputProps('agreed', { type: 'checkbox' })}
            />
            <Group justify="center" mt="md">
              <Button
                type="submit"
                radius="xl"
                size="md"
                px="lg"
                style={{ backgroundColor: PERSIAN_PINK }}
              >
                送信する
              </Button>
            </Group>
          </Stack>
        </Box>
      </Container>
    </>
  );
}

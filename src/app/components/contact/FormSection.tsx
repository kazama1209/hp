'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Group,
  Stack,
  TextInput,
  Textarea,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { motion } from 'framer-motion';
import { PERSIAN_PINK } from '../../constants/colors';
import { ContactFormValues } from '@/app/shared/types/contact';

const MotionDiv = motion.div;

type FormSectionProps = {
  onSubmit: (values: ContactFormValues) => Promise<void>;
};

export default function FormSection({ onSubmit }: FormSectionProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    initialValues: {
      name: '',
      nameKana: '',
      company: '',
      phone: '',
      email: '',
      message: '',
      agreed: false,
    },

    validate: {
      name: (value) => (value ? null : '必須項目です'),
      nameKana: (value) => (value ? null : '必須項目です'),
      phone: (value) => (value ? null : '必須項目です'),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'メールアドレスが不正です'),
      message: (value) => (value ? null : '必須項目です'),
    },
  });

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Box
        component="form"
        onSubmit={form.onSubmit(async (values) => {
          if (!window.confirm('入力した内容で送信します。よろしいですか？')) return;
          try {
            setIsLoading(true);
            await onSubmit(values);
            form.reset();
          } finally {
            setIsLoading(false);
          }
        })}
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
          <TextInput label="フリガナ" withAsterisk {...form.getInputProps('nameKana')} />
          <TextInput label="法人名" {...form.getInputProps('company')} />
          <TextInput label="電話番号" withAsterisk {...form.getInputProps('phone')} />
          <TextInput label="メールアドレス" withAsterisk {...form.getInputProps('email')} />
          <Textarea
            label="お問い合わせ内容"
            rows={8}
            withAsterisk
            {...form.getInputProps('message')}
          />
          <Group justify="center" mt="md">
            <Button
              type="submit"
              radius="xl"
              size="md"
              px="lg"
              style={{ backgroundColor: PERSIAN_PINK }}
              loading={isLoading}
            >
              送信する
            </Button>
          </Group>
        </Stack>
      </Box>
    </MotionDiv>
  );
}

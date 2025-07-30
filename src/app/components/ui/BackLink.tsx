'use client';

import { useRouter } from 'next/navigation';
import { Anchor, Group } from '@mantine/core';
import { IoIosArrowBack } from 'react-icons/io';

type BackLinkProps = {
  label?: string;
};

export default function BackLink({ label = '戻る' }: BackLinkProps) {
  const router = useRouter();

  return (
    <Anchor
      component="button"
      type="button"
      onClick={() => router.back()}
      c="blue"
    >
      <Group gap="xs">
        <IoIosArrowBack size={16} />
        {label}
      </Group>
    </Anchor>
  );
}

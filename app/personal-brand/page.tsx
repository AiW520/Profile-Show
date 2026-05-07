import React from 'react';
import PersonalBrandClient from '@/components/personal/PersonalBrandClient';
import { getCertificates } from '@/lib/content';

export default function PersonalBrandPage() {
  const certificates = getCertificates();
  const intro = '你是创意视觉与品牌叙事结合的复合型创作者，擅长用沉浸式视觉讲故事，连接艺术与产品。';

  return <PersonalBrandClient certificates={certificates} intro={intro} />;
}

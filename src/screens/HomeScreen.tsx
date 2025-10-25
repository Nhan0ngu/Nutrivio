import React from 'react';
import FeedList from '@/components/FeedList';

export default function HomeScreen({ navigation }: any) {
  return (
    <FeedList
      group="balance"
      title="Gợi ý hôm nay"
      onPressItem={(d) => navigation.navigate('DishDetail', { id: d.id })}
    />
  );
}

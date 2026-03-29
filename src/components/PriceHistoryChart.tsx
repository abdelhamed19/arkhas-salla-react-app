import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polyline, Line, Text as SvgText } from 'react-native-svg';
import type { PriceHistoryEntry } from '../types';
import { colors, typography } from '../constants/theme';

interface PriceHistoryChartProps {
  history: PriceHistoryEntry[];
  currentPrice: number;
  width?: number;
  height?: number;
}

export const PriceHistoryChart: React.FC<PriceHistoryChartProps> = memo(({
  history,
  currentPrice,
  width = 280,
  height = 64,
}) => {
  if (!history || history.length < 2) return null;

  // Sort by date ascending
  const sorted = [...history]
    .sort((a, b) => new Date(a.last_update_at).getTime() - new Date(b.last_update_at).getTime());

  // Include current price as final point
  const prices = [...sorted.map(h => parseFloat(h.price)), currentPrice];
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const padX = 4;
  const padY = 8;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const points = prices.map((p, i) => {
    const x = padX + (i / (prices.length - 1)) * chartW;
    const y = padY + (1 - (p - min) / range) * chartH;
    return `${x},${y}`;
  });

  // Determine trend color
  const first = prices[0];
  const last = prices[prices.length - 1];
  const trendColor = last <= first ? colors.success : colors.danger;

  const minFormatted = Math.round(min).toLocaleString('ar-EG');
  const maxFormatted = Math.round(max).toLocaleString('ar-EG');

  return (
    <View style={styles.container}>
      <View style={styles.yLabels}>
        <Text style={[styles.yLabel, { color: colors.danger }]}>{maxFormatted}</Text>
        <Text style={[styles.yLabel, { color: colors.success }]}>{minFormatted}</Text>
      </View>
      <Svg width={width} height={height}>
        {/* Grid lines */}
        <Line
          x1={padX} y1={padY}
          x2={width - padX} y2={padY}
          stroke={colors.border} strokeWidth={0.5}
        />
        <Line
          x1={padX} y1={height - padY}
          x2={width - padX} y2={height - padY}
          stroke={colors.border} strokeWidth={0.5}
        />
        {/* Chart line */}
        <Polyline
          points={points.join(' ')}
          fill="none"
          stroke={trendColor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
});

PriceHistoryChart.displayName = 'PriceHistoryChart';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  yLabels: {
    justifyContent: 'space-between',
    height: 64,
    paddingVertical: 8,
    marginRight: 4,
  },
  yLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
});
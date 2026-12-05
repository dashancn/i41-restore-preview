const roleLabels = {
  encoder: '图像编码器',
  unet: '生成模型',
  decoder: '图像解码器',
};

const prepareRanges = {
  encoder: [1, 9],
  unet: [16, 23],
  decoder: [90, 94],
};

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
const rounded = value => Math.round(value * 10) / 10;
const itemFraction = ({ item = 1, totalItems = 1 }) => clamp(item / Math.max(1, totalItems), 0, 1);

export function describeRunProgress(event = {}) {
  const { stage, role, phase, bytes = 0, config } = event;
  const label = roleLabels[role] || role || '模型';

  if (stage === 'prepare') {
    const [start, end] = prepareRanges[role] || [1, 9];
    if (phase === 'read' && config?.bytes > 0) {
      const fraction = clamp(bytes / config.bytes, 0, 1);
      return {
        percent: rounded(start + (end - start) * fraction),
        text: `正在读取${label}缓存：${(fraction * 100).toFixed(1)}%`,
      };
    }
    const text = phase === 'verify' ? `正在校验${label}…` : `正在准备${label}…`;
    return { percent: start, text };
  }

  if (stage === 'initialize') return {
    percent: prepareRanges[role]?.[1] ?? 9,
    text: `正在初始化${label} WebGPU 会话；首次编译可能需要较长时间…`,
  };

  if (stage === 'validate' && role === 'unet') return {
    percent: 23.5,
    text: '正在校验生成模型 WebGPU 数值；异常输出会被阻止…',
  };

  if (stage === 'initialized') return {
    percent: role === 'encoder' ? 10 : role === 'unet' ? 24 : 95,
    text: `${label}已初始化。`,
  };

  if (stage === 'encode') {
    const fraction = itemFraction(event);
    return { percent: rounded(10 + fraction * 6), text: `区域 ${event.item}/${event.totalItems}：编码输入…` };
  }

  if (stage === 'denoise') {
    const totalItems = Math.max(1, event.totalItems || 1);
    const total = Math.max(1, event.total || 1);
    const overall = clamp(((event.item || 1) - 1 + (event.step || 0) / total) / totalItems, 0, 1);
    return {
      percent: rounded(24 + overall * 66),
      text: `区域 ${event.item}/${totalItems}：生成 ${event.step} / ${total}`,
    };
  }

  if (stage === 'decode') {
    const fraction = itemFraction(event);
    return { percent: rounded(95 + fraction * 4), text: `区域 ${event.item}/${event.totalItems}：解码生成结果…` };
  }

  return { percent: 1, text: '生成任务已启动…' };
}

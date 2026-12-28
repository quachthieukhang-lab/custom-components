import type { ComponentDocs } from '@/docs/types';
import Basic from './examples/Basic';
import basicCode from './examples/Basic.tsx?raw';
import CustomBands from './examples/CustomBands';
import customBandsCode from './examples/CustomBands.tsx?raw';
import Empty from './examples/Empty';
import emptyCode from './examples/Empty.tsx?raw';

const docs: ComponentDocs = {
  description:
    'Thang đo chia theo ngưỡng, cho biết một giá trị đang thuộc mức nào và nằm ở đâu trong mức đó.',
  importCode: "import { ThresholdScale, type ThresholdBand } from '@/components/ThresholdScale';",
  examples: [
    {
      title: 'Cơ bản',
      description: 'Kéo thanh bên dưới để xem mức, màu và vạch thay đổi theo giá trị.',
      Component: Basic,
      code: basicCode,
    },
    {
      title: 'Số đoạn tùy ý',
      description: 'Mỗi phần tử trong bands là một đoạn. Độ rộng đoạn và chữ mô tả ngưỡng tự tính theo from.',
      Component: CustomBands,
      code: customBandsCode,
    },
    {
      title: 'Chưa có giá trị',
      description: 'Truyền null khi chưa chấm điểm. Thang đo giữ nguyên kích thước, không chọn mức nào.',
      Component: Empty,
      code: emptyCode,
    },
  ],
  props: [
    {
      name: 'value',
      type: 'number | null',
      isRequired: true,
      description: 'Giá trị hiện tại. Giá trị ngoài khoảng sẽ được đưa về đầu hoặc cuối thang đo.',
    },
    {
      name: 'bands',
      type: 'ThresholdBand[]',
      isRequired: true,
      description:
        'Các mức { label, from, color }, với color là giá trị màu CSS. Xếp from tăng dần và không trùng label.',
    },
    {
      name: 'aria-label',
      type: 'string',
      isRequired: true,
      description: 'Tên thang đo cho trình đọc màn hình.',
    },
    { name: 'max', type: 'number', defaultValue: '100', description: 'Giá trị lớn nhất của thang đo.' },
    {
      name: '...others',
      type: "ComponentProps<'div'>",
      description: 'Thuộc tính của thẻ div, như className, style, id.',
    },
  ],
  useWhen: [
    'Người dùng cần biết giá trị thuộc mức nào, không chỉ biết con số.',
    'Các ngưỡng cố định và có tên, như Thấp, Trung bình, Cao.',
  ],
  avoidWhen: [
    'Thể hiện tiến độ đang chạy: dùng component Progress.',
    'Cho người dùng chọn giá trị: dùng component Slider.',
    'Khung hẹp dưới 200px hoặc có quá nhiều mức: nhãn sẽ xuống dòng, nên chỉ hiện tên mức.',
  ],
  accessibility: [
    'Có role="meter", trình đọc màn hình đọc cả giá trị và tên mức, ví dụ "86,7%, mức Cao".',
    'Mức đang chọn được in đậm và có vạch đánh dấu, nên không phụ thuộc vào màu.',
    'Khi chưa có giá trị, trình đọc màn hình đọc tên thang đo kèm "chưa có giá trị".',
  ],
};

export default docs;

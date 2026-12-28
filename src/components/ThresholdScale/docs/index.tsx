import type { ComponentDocs } from '@/docs/types';
import Basic from './examples/Basic';
import basicCode from './examples/Basic.tsx?raw';
import CustomBands from './examples/CustomBands';
import customBandsCode from './examples/CustomBands.tsx?raw';
import ReversedColors from './examples/ReversedColors';
import reversedColorsCode from './examples/ReversedColors.tsx?raw';
import ProjectColors from './examples/ProjectColors';
import projectColorsCode from './examples/ProjectColors.tsx?raw';
import HiddenValue from './examples/HiddenValue';
import hiddenValueCode from './examples/HiddenValue.tsx?raw';
import Empty from './examples/Empty';
import emptyCode from './examples/Empty.tsx?raw';

const docs: ComponentDocs = {
  description:
    'Thang đo chia đoạn dùng chung cho các chỉ số phần trăm, cho biết giá trị hiện tại là bao nhiêu, nằm ở đâu và thuộc mức nào. Ví dụ: độ tin cậy, độ đầy đủ hồ sơ, mức hoàn thành KPI, dung lượng đã dùng.',
  importCode: "import { ThresholdScale, type ThresholdBand } from '@/components/ThresholdScale';",
  examples: [
    {
      title: 'Cơ bản',
      description: 'Kéo thanh bên dưới để xem số, vạch, mức và màu thay đổi theo giá trị.',
      Component: Basic,
      code: basicCode,
    },
    {
      title: 'Số đoạn tùy ý',
      description:
        'Mỗi phần tử trong bands là một đoạn, tự đặt tên và màu. Độ rộng đoạn và dòng chữ bên dưới tự tính theo from.',
      Component: CustomBands,
      code: customBandsCode,
    },
    {
      title: 'Càng cao càng xấu',
      description: 'Màu đi theo từng đoạn, nên chỉ cần đảo thứ tự màu khi giá trị cao là tín hiệu xấu.',
      Component: ReversedColors,
      code: reversedColorsCode,
    },
    {
      title: 'Nối màu với dự án',
      description:
        'Khai báo các biến --threshold-scale-* bằng màu của dự án, thường đặt một lần ở :root. Biến nào không khai báo thì dùng màu F88 dự phòng. Ví dụ này nối với màu của Mantine.',
      Component: ProjectColors,
      code: projectColorsCode,
    },
    {
      title: 'Ẩn số %',
      description: 'Đặt showValue={false} khi con số đã hiện ở chỗ khác, tránh lặp lại.',
      Component: HiddenValue,
      code: hiddenValueCode,
    },
    {
      title: 'Chưa có giá trị',
      description:
        'Truyền null khi chưa có dữ liệu. Thang đo giữ nguyên kích thước, không hiện số và không chọn mức nào.',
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
        'Các đoạn { label, from, color }, với from là điểm bắt đầu và color là giá trị màu CSS, nên dùng var(--ten-bien, #hex). Xếp from tăng dần và không trùng label.',
    },
    {
      name: 'aria-label',
      type: 'string',
      isRequired: true,
      description: 'Tên thang đo cho trình đọc màn hình.',
    },
    { name: 'max', type: 'number', defaultValue: '100', description: 'Giá trị lớn nhất của thang đo.' },
    {
      name: 'showValue',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Hiện số % phía trên vạch. Khi ẩn, trình đọc màn hình vẫn đọc giá trị.',
    },
    {
      name: '...others',
      type: "ComponentProps<'div'>",
      description: 'Thuộc tính của thẻ div, như className, style, id.',
    },
  ],
  useWhen: [
    'Một giá trị phần trăm nằm trên thang có các đoạn xếp theo thứ tự và có tên.',
    'Người dùng cần hiểu con số là tốt hay xấu, còn cách đoạn kế tiếp bao xa.',
    'Chất lượng và mức hoàn thành: độ tin cậy, độ đầy đủ hồ sơ, KPI.',
    'Mức sử dụng và rủi ro: dung lượng, hạn mức đã dùng, tỷ lệ vay trên giá trị tài sản (LTV).',
  ],
  avoidWhen: [
    'Thể hiện tiến độ đang chạy: dùng component Progress.',
    'Cho người dùng chọn giá trị: dùng component Slider.',
    'So sánh tỷ trọng hoặc xem xu hướng theo thời gian: dùng biểu đồ.',
    'Giá trị có đơn vị khác %, như số ngày hoặc điểm: số và ngưỡng luôn hiển thị kèm %.',
    'Khung hẹp dưới 200px hoặc có quá nhiều mức: nhãn sẽ xuống dòng, nên chỉ hiện tên mức.',
  ],
  accessibility: [
    'Có role="meter", trình đọc màn hình đọc cả giá trị và tên mức, ví dụ "86,7%, mức Cao".',
    'Mức đang chọn được in đậm và có vạch đánh dấu, nên không phụ thuộc vào màu.',
    'Khi chưa có giá trị, trình đọc màn hình đọc tên thang đo kèm "chưa có giá trị".',
  ],
};

export default docs;

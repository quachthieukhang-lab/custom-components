import type { ComponentDocs } from '@/docs/types';
import Basic from './examples/Basic';
import basicCode from './examples/Basic.tsx?raw';
import InsideButton from './examples/InsideButton';
import insideButtonCode from './examples/InsideButton.tsx?raw';
import Controlled from './examples/Controlled';
import controlledCode from './examples/Controlled.tsx?raw';
import Sizes from './examples/Sizes';
import sizesCode from './examples/Sizes.tsx?raw';
import ProjectColors from './examples/ProjectColors';
import projectColorsCode from './examples/ProjectColors.tsx?raw';

const docs: ComponentDocs = {
  description:
    'Bóng đèn minh họa, bình thường tắt và sáng lên khi rê chuột vào. Dùng làm điểm nhấn cho gợi ý, mẹo hoặc trạng thái bật/tắt.',
  importCode: "import { LightBulb } from '@/components/LightBulb';",
  examples: [
    {
      title: 'Cơ bản',
      description: 'Rê chuột vào bóng đèn để bật sáng, đưa chuột ra để tắt.',
      Component: Basic,
      code: basicCode,
    },
    {
      title: 'Trong nút hoặc liên kết',
      description:
        'Đèn sáng khi rê chuột vào bất kỳ đâu trên nút, hoặc khi chuyển tới nút bằng phím Tab. Nút bị khóa thì đèn không sáng.',
      Component: InsideButton,
      code: insideButtonCode,
    },
    {
      title: 'Tự điều khiển',
      description: 'Truyền isOn để bật/tắt theo trạng thái của ứng dụng. Khi đó hover không còn tác dụng.',
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: 'Kích thước',
      description:
        'sm 48px, md 96px, lg 160px. Quầng sáng nằm trọn trong khung nên không đè lên nội dung bên cạnh.',
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: 'Nối màu với dự án',
      description:
        'Khai báo các biến --light-bulb-* bằng màu của dự án, thường đặt một lần ở :root. Biến nào không khai báo thì dùng màu dự phòng. Ví dụ này nối với màu của Mantine.',
      Component: ProjectColors,
      code: projectColorsCode,
    },
  ],
  props: [
    {
      name: 'isOn',
      type: 'boolean',
      description: 'Bỏ trống để sáng khi hover. Truyền true hoặc false để tự điều khiển.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Kích thước khung vuông.',
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Mô tả cho trình đọc màn hình, chỉ cần khi bóng đèn mang ý nghĩa riêng.',
    },
    {
      name: '...others',
      type: "ComponentProps<'span'>",
      description: 'Thuộc tính của thẻ span, như className, style, id.',
    },
  ],
  useWhen: [
    'Làm điểm nhấn cho khu vực gợi ý, mẹo sử dụng hoặc màn hình trống.',
    'Minh họa trạng thái bật/tắt bên cạnh một công tắc.',
  ],
  avoidWhen: [
    'Cần icon nhỏ dưới 24px: dùng bộ icon của dự án, chi tiết bóng đèn sẽ không còn rõ.',
    'Cần một nút bật/tắt: dùng Switch, bóng đèn chỉ để hiển thị và không nhận thao tác bấm.',
    'Hover là cách duy nhất để biết một thông tin: màn hình cảm ứng không có hover.',
  ],
  accessibility: [
    'Mặc định là hình trang trí, trình đọc màn hình bỏ qua. Khi có aria-label thì được đọc như một hình ảnh.',
    'Khi tự điều khiển, đổi aria-label theo trạng thái, ví dụ "Đèn đang bật" và "Đèn đang tắt".',
    'Trạng thái sáng có thêm các tia quanh bầu đèn, nên không chỉ dựa vào màu.',
    'Tắt hiệu ứng chuyển dần khi hệ điều hành bật chế độ giảm chuyển động.',
  ],
};

export default docs;

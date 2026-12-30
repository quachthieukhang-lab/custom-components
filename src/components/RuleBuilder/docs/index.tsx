import type { ComponentDocs } from '@/docs/types';
import { dataFormat } from './dataFormat';
import Basic from './examples/Basic';
import basicCode from './examples/Basic.tsx?raw';
import WithAntDesign from './examples/WithAntDesign';
import withAntDesignCode from './examples/WithAntDesign.tsx?raw';
import WithMantine from './examples/WithMantine';
import withMantineCode from './examples/WithMantine.tsx?raw';
import Validation from './examples/Validation';
import validationCode from './examples/Validation.tsx?raw';
import Customized from './examples/Customized';
import customizedCode from './examples/Customized.tsx?raw';
import Disabled from './examples/Disabled';
import disabledCode from './examples/Disabled.tsx?raw';
import ProjectColors from './examples/ProjectColors';
import projectColorsCode from './examples/ProjectColors.tsx?raw';

const docs: ComponentDocs = {
  description:
    'Trình dựng điều kiện lọc dạng cây: ghép nhiều điều kiện bằng AND/OR và lồng nhóm trong nhóm. Dùng cho bộ lọc nâng cao, phân nhóm người dùng, quy tắc tự động hóa.',
  importCode: "import { RuleBuilder, createRuleGroup, type RuleSubject } from '@/components/RuleBuilder';",
  examples: [
    {
      title: 'Cơ bản',
      description:
        'Ô giá trị đổi theo thuộc tính: danh sách chọn, chữ, số có đơn vị, ngày hoặc khoảng. Kéo tay nắm bên trái để sắp xếp, có thể thả sang nhóm khác.',
      Component: Basic,
      code: basicCode,
    },
    {
      title: 'Dùng ô của Ant Design',
      description:
        'Truyền một lần ở RuleBuilder, component tự gọi cho từng ô: renderSelect cho các ô chọn, renderValueInput cho ô nhập chữ, số, ngày. Dữ liệu trả ra vẫn là chuỗi như ô mặc định, nên ngày cần đổi về dạng YYYY-MM-DD.',
      Component: WithAntDesign,
      code: withAntDesignCode,
    },
    {
      title: 'Dùng ô của Mantine',
      description:
        'Chỉ thay những ô cần thay: trả về undefined thì ô đó dùng bản mặc định. Ví dụ này thay ô chọn và ô số, giữ ô chữ.',
      Component: WithMantine,
      code: withMantineCode,
    },
    {
      title: 'Báo lỗi',
      description:
        'Truyền errors với key là id của điều kiện. Quy tắc kiểm tra do dự án tự viết. Nhập giá trị để thấy lỗi biến mất.',
      Component: Validation,
      code: validationCode,
    },
    {
      title: 'Toán tử, tên cột và số cấp riêng',
      description:
        'Khai báo operators để thay bộ toán tử mặc định, valueCount là số ô giá trị toán tử cần. maxDepth={2} chỉ cho phép một cấp nhóm con. Ví dụ này bắt đầu từ trạng thái rỗng.',
      Component: Customized,
      code: customizedCode,
    },
    {
      title: 'Chỉ xem',
      description: 'isDisabled khóa mọi ô và ẩn các nút thêm, xóa, kéo. Vẫn thu gọn và mở rộng nhóm được.',
      Component: Disabled,
      code: disabledCode,
    },
    {
      title: 'Nối màu với dự án',
      description:
        'Khai báo các biến --rule-builder-* bằng màu của dự án, thường đặt một lần ở :root. Màu nhóm đi theo AND/OR, không theo cấp. Ví dụ này nối với màu của Mantine.',
      Component: ProjectColors,
      code: projectColorsCode,
    },
  ],
  props: [
    {
      name: 'value',
      type: 'RuleGroup',
      isRequired: true,
      description:
        'Nhóm gốc chứa toàn bộ cây điều kiện, là dữ liệu JSON thuần nên lưu thẳng được. Tạo mới bằng createRuleGroup().',
    },
    {
      name: 'onChange',
      type: '(value: RuleGroup) => void',
      isRequired: true,
      description: 'Nhận cây mới sau mỗi thay đổi. Cây cũ không bị sửa nên giữ lại được để làm hoàn tác.',
    },
    {
      name: 'subjects',
      type: 'RuleSubject[]',
      isRequired: true,
      description:
        'Danh sách đối tượng. Mỗi đối tượng có attributes, mỗi thuộc tính khai báo type (text, number, date) hoặc options, kèm unit và operators nếu cần.',
    },
    {
      name: 'errors',
      type: 'Record<string, RuleError>',
      description: 'Lỗi theo id của điều kiện, gồm message và field là ô gây lỗi.',
    },
    {
      name: 'maxDepth',
      type: 'number',
      defaultValue: 'Infinity',
      description: 'Số cấp nhóm tối đa, tính cả nhóm gốc. Tới giới hạn thì ẩn nút thêm nhóm.',
    },
    {
      name: 'isDisabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Chỉ cho xem, không cho sửa.',
    },
    {
      name: 'fieldLabels',
      type: 'Partial<Record<RuleField, string>>',
      description: 'Đổi tên cột subject, attribute, operator, value.',
    },
    {
      name: 'renderSelect',
      type: '(props: RuleSelectRenderProps) => ReactNode',
      description:
        'Thay mọi ô chọn bằng component của dự án. Được gọi cho từng ô, field cho biết đang vẽ ô nào. Nhận thêm condition, value, options, onChange, id, label, placeholder, isDisabled, isInvalid, errorId. Trả về undefined để dùng ô mặc định.',
    },
    {
      name: 'renderValueInput',
      type: '(props: RuleValueInputRenderProps) => ReactNode',
      description:
        'Thay mọi ô nhập giá trị. Được gọi cho từng ô, type cho biết kiểu dữ liệu (text, number, date). Nhận như renderSelect nhưng có type và unit thay cho field và options. Toán tử hai giá trị gọi hàm này hai lần, mỗi lần một ô.',
    },
    {
      name: '...others',
      type: "ComponentProps<'div'>",
      description: 'Thuộc tính của thẻ div, như className, style, id.',
    },
  ],
  useWhen: [
    'Người dùng cần tự ghép nhiều điều kiện có cả AND lẫn OR.',
    'Danh sách thuộc tính lấy từ cấu hình hoặc API, thay đổi theo thời gian.',
  ],
  data: dataFormat,
  avoidWhen: [
    'Chỉ lọc theo vài trường cố định: dùng các ô lọc thông thường, nhanh hơn nhiều.',
    'Mọi điều kiện luôn nối bằng AND: dùng một danh sách điều kiện phẳng.',
    'Cần viết công thức hoặc tính toán giữa các trường: dùng ô nhập biểu thức.',
  ],
  accessibility: [
    'Sắp xếp được bằng bàn phím: chuyển tới tay nắm rồi bấm phím mũi tên lên hoặc xuống, điều kiện đi vào và ra khỏi nhóm trên đường đi. Vị trí mới được đọc lên cho trình đọc màn hình.',
    'Sau khi thêm, xóa hoặc di chuyển, focus được đặt vào phần tử liên quan thay vì mất về đầu trang.',
    'AND/OR là nhóm radio thật, kèm dòng chữ "Tất cả điều kiện" hoặc "Bất kỳ điều kiện" nên không chỉ phân biệt bằng màu.',
    'Lỗi được gắn với đúng ô qua aria-invalid và aria-describedby.',
    'Khi tự vẽ ô, gắn id, label và errorId vào component của dự án để giữ liên kết với nhãn và dòng báo lỗi.',
  ],
};

export default docs;

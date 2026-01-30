
import { Project, ProjectLevel, ProjectStatus, Publication, HumanResource, Commercialization, AwardData, EnterpriseCoop } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nghiên cứu ứng dụng AI trong chẩn đoán hình ảnh y tế',
    code: 'QG.2023.01',
    level: ProjectLevel.NATIONAL,
    piName: 'Nguyễn Văn A',
    piGender: 'Nam',
    piDOB: '1985-05-20',
    secondaryPIName: 'Lê Văn C',
    approvalYear: 2023,
    status: ProjectStatus.ONGOING,
    isInternational: true,
    partnersCount: 2,
    intlConferencesCount: 1,
    intlPapersCount: 2,
    isEnterpriseCoop: true,
    hasPatent: true,
    hasUtilitySolution: false,
    hasSchoolInitiative: false,
    studentInvolved: true,
    studentPapersCount: 2,
    studentAwardsCount: 1,
    budget: 1500000000,
    transferRevenue: 200000000,
    deadlineDate: '2025-12-31'
  },
  {
    id: '2',
    title: 'Phát triển vật liệu mới cho pin năng lượng mặt trời',
    code: 'B.2024.05',
    level: ProjectLevel.MINISTRY,
    piName: 'Trần Thị B',
    piGender: 'Nữ',
    piDOB: '1992-11-10',
    approvalYear: 2024,
    status: ProjectStatus.APPROVED,
    isInternational: false,
    partnersCount: 0,
    intlConferencesCount: 0,
    intlPapersCount: 0,
    isEnterpriseCoop: false,
    hasPatent: false,
    hasUtilitySolution: true,
    hasSchoolInitiative: false,
    studentInvolved: true,
    studentPapersCount: 0,
    studentAwardsCount: 0,
    budget: 500000000,
    transferRevenue: 0,
    deadlineDate: '2026-06-30'
  },
  {
    id: '3',
    title: 'Đánh giá tác động của biến đổi khí hậu đến sức khỏe cộng đồng',
    code: 'CS.2022.12',
    level: ProjectLevel.UNIVERSITY,
    piName: 'Lê Văn C',
    piGender: 'Nam',
    piDOB: '1978-03-15',
    approvalYear: 2022,
    status: ProjectStatus.COMPLETED,
    isInternational: false,
    partnersCount: 1,
    intlConferencesCount: 2,
    intlPapersCount: 1,
    isEnterpriseCoop: true,
    hasPatent: false,
    hasUtilitySolution: false,
    hasSchoolInitiative: true,
    studentInvolved: true,
    studentPapersCount: 3,
    studentAwardsCount: 2,
    budget: 80000000,
    transferRevenue: 50000000,
    deadlineDate: '2023-12-31',
    isCompletedOnTime: true
  }
];

export const MOCK_PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    title: 'Deep Learning for Medical Imaging: A Comprehensive Review',
    journal: 'IEEE Transactions on Medical Imaging',
    type: 'ISI',
    year: 2023,
    authors: 'Nguyen Van A, Smith J.',
    correspondingAuthor: 'Nguyen Van A',
    doi: '10.1109/TMI.2023.1234567',
    field: 'Công nghệ y sinh'
  },
  {
    id: 'p2',
    title: 'Advanced Materials for Solar Harvesting',
    journal: 'Nature Materials',
    type: 'Scopus',
    year: 2024,
    authors: 'Tran Thi B, Lee K.',
    correspondingAuthor: 'Tran Thi B',
    field: 'Vật liệu học'
  },
  {
    id: 'p3',
    title: 'Epidemiology of Tropical Diseases in Southeast Asia',
    journal: 'The Lancet',
    type: 'ISI',
    year: 2022,
    authors: 'Le Van C, Doe R.',
    correspondingAuthor: 'Le Van C',
    field: 'Y tế công cộng'
  },
  {
    id: 'p4',
    title: 'Cải tiến quy trình sàng lọc bệnh nhân tại khoa khám bệnh',
    journal: 'Tạp chí Y học TP.HCM',
    type: 'Khác',
    otherTypeDetail: 'Tạp chí chuyên ngành trong nước',
    year: 2023,
    authors: 'Phạm Văn D, Nguyễn Văn A',
    correspondingAuthor: 'Phạm Văn D',
    field: 'Quản lý Y tế'
  },
  {
    id: 'p5',
    title: 'Ứng dụng Telemedicine trong theo dõi bệnh nhân F0 tại nhà',
    journal: 'Tạp chí Khoa học Sức khỏe',
    type: 'Q3',
    year: 2022,
    authors: 'Hoàng Thị E, Trần Thị B',
    correspondingAuthor: 'Hoàng Thị E',
    field: 'Y học lâm sàng'
  },
  {
    id: 'p6',
    title: 'Xây dựng mô hình thực tập thực tế ảo cho sinh viên Y khoa',
    journal: 'Tạp chí Giáo dục Y học',
    type: 'Q4',
    year: 2024,
    authors: 'Lê Văn C, Vũ Văn F',
    correspondingAuthor: 'Lê Văn C',
    field: 'Giáo dục Y khoa'
  }
];

export const MOCK_HR: HumanResource[] = [
  { id: 'hr1', name: 'GS.TS. Nguyễn Văn A', dob: '1985-05-20', degree: 'Giáo sư', field: 'Y sinh học', unit: 'Khoa Y' },
  { id: 'hr2', name: 'PGS.TS. Trần Thị B', dob: '1992-11-10', degree: 'Phó Giáo sư', field: 'Dược lý học', unit: 'Khoa Dược' },
  { id: 'hr3', name: 'TS. Lê Văn C', dob: '1978-03-15', degree: 'Tiến sĩ', field: 'Y tế công cộng', unit: 'Khoa Y tế Công cộng' }
];

export const MOCK_COMMERCIALS: Commercialization[] = [
  { id: 'c1', title: 'Phần mềm AI chẩn đoán bệnh phổi', author: 'Nguyễn Văn A', unit: 'Khoa Y', enterprise: 'VinBrain', status: 'Đã chuyển giao', year: 2023 },
  { id: 'c2', title: 'Quy trình chiết xuất Nano Curcumin', author: 'Trần Thị B', unit: 'Khoa Dược', enterprise: 'Dược Hậu Giang', status: 'Đang thực hiện', year: 2024 },
  { id: 'c3', title: 'Thiết bị đo nồng độ oxy thông minh', author: 'Phạm Văn D', unit: 'Trung tâm CNTT', enterprise: 'Viettel Health', status: 'Đã chuyển giao', year: 2022 }
];

export const MOCK_AWARDS: AwardData[] = [
  { id: 'a1', title: 'Hệ thống hỗ trợ phẫu thuật robot', author: 'Nhóm nghiên cứu Ngoại khoa', unit: 'Khoa Y', date: '2023-05-15', awardName: 'Giải thưởng Sáng tạo TP.HCM' },
  { id: 'a2', title: 'Nghiên cứu đột biến gen ung thư vú', author: 'GS. Nguyễn Văn A', unit: 'Viện Di truyền', date: '2022-11-20', awardName: 'Giải thưởng Tạ Quang Bửu' },
  { id: 'a3', title: 'Hoạt động nghiên cứu vaccine NanoCovax', author: 'PGS. Trần Thị B', unit: 'Khoa Dược', date: '2024-03-08', awardName: 'Giải thưởng Kovalevskaia' }
];

export const MOCK_COOPS: EnterpriseCoop[] = [
  { id: 'cp1', enterpriseName: 'Pfizer Vietnam', field: 'Thử nghiệm lâm sàng', unit: 'Bệnh viện ĐHYD', product: 'Thuốc điều trị tiểu đường mới', year: 2023, note: 'Hợp tác 5 năm' },
  { id: 'cp2', enterpriseName: 'Pharmacity', field: 'Đào tạo và Tuyển dụng', unit: 'Khoa Dược', product: 'Học bổng và thực tập sinh', year: 2024, note: 'Đã ký MOU' },
  { id: 'cp3', enterpriseName: 'Samsung Health', field: 'Công nghệ Y tế', unit: 'Trung tâm CNTT', product: 'Ứng dụng theo dõi sức khỏe cá nhân', year: 2022, note: 'Giai đoạn thử nghiệm' }
];

export const APP_CONFIG = {
  YEAR_RANGE: [2020, 2021, 2022, 2023, 2024, 2025],
};

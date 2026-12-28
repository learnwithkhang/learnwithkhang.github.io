import content from './content.json';
import contentVi from './content-vi.json';

export default content;
export { contentVi };
export type Content = typeof content;

export const ui = {
  latestSub: {
    en: 'Notes on the engineering problems I run into and how I solve them.',
    vi: 'Ghi chép về những bài toán kỹ thuật (engineering problems) thực tế và cách mình xử lý.',
  },
  allPostsBack: { en: '← All posts', vi: '← Tất cả bài viết' },
  blogTitle: { en: 'Writing', vi: 'Bài viết kỹ thuật' },
  blogEmpty: {
    en: 'First posts are on the way. Check back soon.',
    vi: 'Những bài viết đầu tiên đang được hoàn thiện. Hẹn bạn quay lại sớm nhé.',
  },
  allCategory: { en: 'All', vi: 'Tất cả' },
  minRead: { en: 'min read', vi: 'phút đọc' },
  minRound: { en: 'min', vi: 'phút' },
  updated: { en: 'Updated', vi: 'Cập nhật' },
  references: { en: 'References', vi: 'Tài liệu tham khảo' },
  rssFeed: { en: 'RSS feed', vi: 'Nguồn cấp RSS' },
  blogEyebrow: { en: 'Blog', vi: 'Blog' },
  statPosts: { en: 'posts', vi: 'bài viết' },
  statSeries: { en: 'series', vi: 'series' },
  statReading: { en: 'of reading', vi: 'thời gian đọc' },
  latest: { en: 'Latest', vi: 'Mới nhất' },
  alsoNew: { en: 'Also new', vi: 'Cũng mới' },
  readThePost: { en: 'Read the post →', vi: 'Đọc bài viết →' },
  partOf: { en: 'Part {n} of {m}', vi: 'Phần {n}/{m}' },
  bookSeries: { en: 'Book series', vi: 'Series theo sách' },
  bookSeriesHint: { en: 'Read in order, or follow a path', vi: 'Đọc theo thứ tự, hoặc chọn một lộ trình' },
  viewAll: { en: 'View all →', vi: 'Xem tất cả →' },
  postsCount: { en: 'posts', vi: 'bài' },
  archive: { en: 'All posts', vi: 'Tất cả bài viết' },
  archiveHint: { en: 'Newest first', vi: 'Mới nhất trước' },
  showAll: { en: 'Show all', vi: 'Hiện tất cả' },
  searchPosts: { en: 'Search posts', vi: 'Tìm bài viết' },
  noMatch: { en: 'No posts match', vi: 'Không có bài nào khớp' },
  openSeries: { en: 'Open the series →', vi: 'Xem cả series →' },
  soon: { en: 'Soon', vi: 'Sắp có' },
  mastLede: {
    en: 'Long reads on programming, systems and markets, each with a quiz to check what stuck.',
    vi: 'Những bài đọc dài về lập trình, hệ thống và thị trường, bài nào cũng có quiz để tự kiểm tra.',
  },
  newSeries: { en: 'New series', vi: 'Series mới' },
  startPart1: { en: 'Start with part 1', vi: 'Đọc từ bài 1' },
  statQuestions: { en: 'questions', vi: 'câu hỏi' },
  readingMap: { en: 'See the reading map', vi: 'Xem sơ đồ đọc' },
  allSeries: { en: 'All series', vi: 'Các series' },
} as const;

# Apache Kafka

## Topic, partition và consumer group là gì?

Topic là luồng bản ghi logic; partition là đơn vị lưu trữ có thứ tự; consumer group phân chia partition cho các consumer trong cùng group.

**Ví dụ:** Topic `orders` có 6 partitions. Một group có 3 consumers có thể phân chia mỗi consumer khoảng 2 partitions; một partition tại một thời điểm chỉ được một consumer trong cùng group xử lý.

## At-least-once và exactly-once khác nhau thế nào?

At-least-once có thể xử lý trùng sau retry, vì vậy consumer nên idempotent. Exactly-once trong Kafka phụ thuộc cấu hình transactional producer và phạm vi pipeline, không tự bảo đảm side effect bên ngoài Kafka chỉ diễn ra một lần.

**Ví dụ:** Khi ghi đơn hàng vào MySQL, dùng unique event ID để chống xử lý trùng.

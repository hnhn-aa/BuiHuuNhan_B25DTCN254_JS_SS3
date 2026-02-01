let successCount = 0;
let failCount = 0;
let personRead;
let nameBook;
let dayOfBorrow;
let dayOfExtension;
while (true) {
    let answer = prompt("Có yêu cầu gia hạn mới không? (có / không)").toLowerCase();

    if (answer === "không") {
        break;
    }

    if (answer === "có") {
        personRead = prompt("Nhập tên bạn đọc:");
        nameBook = prompt("Nhập tên sách:");

        while (true) {
            dayOfBorrow = Number(prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1):"));

            if (dayOfBorrow >= 1) {
                break;
            } else {
                alert("Số ngày không hợp lệ, xin vui lòng nhập lại !!!");
            }
        }

        while (true) {
            dayOfExtension = Number(prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1):"));

            if (dayOfExtension >= 1) {
                break;
            } else {
                alert("Số ngày không hợp lệ, xin vui lòng nhập lại !!!");
            }
        }

        let totalDay = dayOfBorrow + dayOfExtension;

        if (totalDay > 60) {
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            failCount++;
        } else if (dayOfBorrow > 45) {
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            failCount++;
        } else {
            console.log("Gia hạn thành công");
            successCount++;
        }
    } else {
        alert("Vui lòng trả lời có / không");
    }
}
console.log("Số lần gia hạn thành công: ", successCount);
console.log("Số lần gia hạn không thành công: ", failCount);
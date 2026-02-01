// Viết chương trình JavaScript giúp thủ thư kiểm tra danh sách sách trả trong ngày và phát hiện các trường hợp quá hạn.

// Cách hoạt động của chương trình:

// Hỏi thủ thư: "Hôm nay có bao nhiêu lượt trả sách?" (số nguyên dương)
// Sử dụng vòng lặp để nhập thông tin từng lượt trả sách:
// Tên người trả
// Tên sách
// Số ngày đã mượn thực tế (người dùng nhập số nguyên từ 1 trở lên)
// Với mỗi lượt trả, chương trình cần:
// Kiểm tra số ngày đã mượn có hợp lệ không (phải là số nguyên ≥ 1) → Nếu không hợp lệ → yêu cầu nhập lại cho đến khi đúng
// Sau khi có số ngày hợp lệ, kiểm tra tình trạng:
// Nếu số ngày ≤ 14 → "Trả đúng hạn"
// Nếu số ngày = 15 đến 21 → "Trả muộn nhẹ" + "Phạt nhắc nhở"
// Nếu số ngày > 21 → "Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt"
// Sau khi nhập xong tất cả lượt trả, in ra thống kê:
// Tổng số lượt trả sách
// Số lượt trả muộn (≥ 15 ngày)
let returnBook = Number(prompt("Hôm nay có bao nhiêu lượt trả sách? (số nguyên dương)" ));
let returnNumber = 0;
let lateReturnNumber = 0;
let personPay ="";
let nameBook ="";
let dayOfBorrow =0;

if(returnBook<=0 || isNaN(returnBook)){
    console.log("Lỗi! Số lượt trả sách không hợp lệ!");
}else{
    while (true) {
        personPay = prompt("Nhập vào tên người trả: ");
        nameBook = prompt("Nhập vào tên cuốn sách: ");
        dayOfBorrow = parseInt(Number(prompt("Nhập vào số ngày đã mượn thực tế: ")));
        if(dayOfBorrow>=1 && isNaN(dayOfBorrow)){
            console.log("Lỗi: Số ngày mượn cần >=1");
        }else{
            break;
        }
    }
    if(dayOfBorrow<=14){
        console.log("Trả đúng hạn");
        returnNumber++;
    }else if(dayOfBorrow>=15 && dayOfBorrow<=21){
        console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
        returnNumber++;
        lateReturnNumber++;
    }else{
        console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
        returnNumber++;
        lateReturnNumber++;
    }
    console.log("Tổng số lượt trả sách", returnNumber);
    console.log("Số lượt trả muộn (>=15 ngày)"), lateReturnNumber;
    
}

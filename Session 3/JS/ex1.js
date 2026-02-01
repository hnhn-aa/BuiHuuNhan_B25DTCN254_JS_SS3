// Viết chương trình JavaScript mô phỏng việc ghi nhận các lượt mượn sách trong một ngày tại quầy thư viện.

// Cách hoạt động của chương trình:

// Hỏi thủ thư: "Hôm nay có bao nhiêu lượt mượn sách?" (số nguyên dương)
// Sử dụng vòng lặp để nhập thông tin từng lượt mượn sách:
// Tên người mượn
// Tên sách
// Số ngày mượn (từ 1 đến 30 ngày)
// Với mỗi lượt mượn, cần kiểm tra:
// Nếu số ngày mượn > 14 → in thông báo: "Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)"
// Nếu số ngày mượn ≤ 14 → in thông báo: "Mượn thành công"
// Sau khi nhập xong tất cả lượt mượn trong ngày, chương trình in ra thống kê:
// Tổng số lượt mượn

let numberBorrow = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách? (số nguyên dương)"));
if(isNaN(numberBorrow) || numberBorrow <=0){
    console.log("Lỗi: Số lượt mượn không hợp lệ!");
}else{
    let count = 0;
    for (let index = 1; index < numberBorrow; index++) {
        let nameBorrow = prompt("Nhập tên người mượn: ");
        let nameBook = prompt("Nhập tên sách: ");
        let dayOfBorrow = Number(prompt("Nhập số ngày mượn: "));
        
        if(dayOfBorrow<=0){
            console.log("Lỗi: Số ngày mượn không hợp lệ!");
        }else if(dayOfBorrow<=14){
            console.log("Mượn thành công");
        }else{
            console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        }
        count = count + 1;
    }
    console.log("===== Thống Kê Cuối Ngày =====");
    console.log("Tổng số lượt mượn: ",count);
    
}
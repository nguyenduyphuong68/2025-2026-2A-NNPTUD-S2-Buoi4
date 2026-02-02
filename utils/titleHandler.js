module.exports = {
    ConvertTitleToSlug: function (title) {
        let result = title.toLowerCase();
        // Thay thế khoảng trắng bằng dấu gạch ngang
        result = result.replace(/\s+/g, '-');
        // Thay thế các ký tự đặc biệt bằng dấu gạch ngang
        result = result.replace(/[^a-z0-9-]/g, '-');
        // Loại bỏ các dấu gạch ngang liên tiếp
        result = result.replace(/-+/g, '-');
        // Loại bỏ dấu gạch ngang ở đầu và cuối
        result = result.replace(/^-+|-+$/g, '');
        return result;
    }
}

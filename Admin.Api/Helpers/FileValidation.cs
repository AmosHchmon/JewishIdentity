using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System;
using System.Security.Cryptography;
using System.Threading.Tasks;
using System.IO;

namespace Admin.Api.Helpers
{
    public static class FileValidation
    {
        private static readonly HashSet<string> AllowedExtensions = new(StringComparer.OrdinalIgnoreCase)
        {
            ".xlsx",
            ".pdf"
        };

        // MIME הוא "hint" בלבד, לכן לא להסתמך עליו לבד
        private static readonly HashSet<string> AllowedContentTypes = new(StringComparer.OrdinalIgnoreCase)
        {
            // XLSX
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            // PDF
            "application/pdf",

            // נפוץ כשפרוקסים/דפדפנים לא מדייקים
            "application/octet-stream"
        };

        // ZIP magic bytes: 50 4B 03 04 ("PK\003\004")  -> XLSX הוא ZIP (OOXML)
        private static readonly byte[] ZipHeader = { 0x50, 0x4B, 0x03, 0x04 };

        // PDF magic bytes: 25 50 44 46 2D ("%PDF-")
        private static readonly byte[] PdfHeader = { 0x25, 0x50, 0x44, 0x46, 0x2D };

        public static async Task<(bool Ok, string? Error)> ValidateAsync(
            IFormFile file,
            long maxBytes = 10_000_000)
        {
            if (file is null) return (false, "No file provided.");
            if (file.Length <= 0) return (false, "Empty file.");
            if (file.Length > maxBytes) return (false, $"File too large (max {maxBytes} bytes).");

            var ext = Path.GetExtension(file.FileName);
            if (string.IsNullOrWhiteSpace(ext) || !AllowedExtensions.Contains(ext))
                return (false, "Invalid file extension.");

            if (!string.IsNullOrWhiteSpace(file.ContentType) && !AllowedContentTypes.Contains(file.ContentType))
                return (false, "Invalid content type.");

            await using var stream = file.OpenReadStream();

            // נקרא את מספר ה-bytes המקסימלי הדרוש לחתימות שלנו
            var header = new byte[Math.Max(ZipHeader.Length, PdfHeader.Length)];
            var read = await stream.ReadAsync(header, 0, header.Length);

            bool isZip = read >= ZipHeader.Length && header.AsSpan(0, ZipHeader.Length).SequenceEqual(ZipHeader);
            bool isPdf = read >= PdfHeader.Length && header.AsSpan(0, PdfHeader.Length).SequenceEqual(PdfHeader);

            // התאמה בין ext לחתימה
            if (ext.Equals(".xlsx", StringComparison.OrdinalIgnoreCase) && !isZip)
                return (false, "File signature is not a valid XLSX (expected ZIP header).");

            if (ext.Equals(".pdf", StringComparison.OrdinalIgnoreCase) && !isPdf)
                return (false, "File signature is not a valid PDF (expected %PDF- header).");

            return (true, null);
        }
    }

}

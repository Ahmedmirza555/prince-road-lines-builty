function generatePDF() {
    const element = document.getElementById("builty");
    html2pdf().from(element).save("Prince_Road_Lines_Builty.pdf");
}
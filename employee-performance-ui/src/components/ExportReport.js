import React from "react";
import { Button } from "@mui/material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function ExportReport() {

  const exportPDF = () => {

    const input = document.body;

    html2canvas(input).then((canvas)=>{

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF();

      pdf.addImage(imgData, "PNG", 0, 0);

      pdf.save("performance-report.pdf");

    });

  };

  return (

    <Button
      variant="contained"
      sx={{marginBottom:4}}
      onClick={exportPDF}
    >
      Download Report
    </Button>

  )

}

export default ExportReport;
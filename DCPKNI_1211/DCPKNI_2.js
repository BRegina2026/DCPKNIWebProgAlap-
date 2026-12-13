$(document).ready(function()
{
    $("#load_data").click(function()
    {
         $("#area").html("");

         $("#area").append("<h2>TOKAJ HEGYALJA EGYETEM</h2>");

         $.getJSON("DCPKNI_orarend.json", function(data)
         {
            $("#area").append("<b>Cím:</b>");
            $("#area").append("&nbsp;" + data.NEPTUNKOD_orarend.cim["iranyitoszam"]);
            $("#area").append("&nbsp;" + data.NEPTUNKOD_orarend.cim["varos"]);
            $("#area").append("&nbsp;" + data.NEPTUNKOD_orarend.cim["utca"] + "<br><br>");

            $("#area").append("<b>Telefonszám:</b><br><ul>");

            for(let i= 0; i < data.NEPTUNKOD_orarend["telefonszam"].length; i++)
            {
                $("#area").append("<li>" + data.NEPTUNKOD_orarend["telefonszam"][i].tipus + ":&nbsp;" + data.NEPTUNKOD_orarend["telefonszam"][i].szam + "</li>");
            }

            $("#area").append("</ul><br><b>THE, PTI Órarend 2026 ősz<b><br><br>");

            for( let i=0; i<data.NEPTUNKOD_orarend.ora.length; i++)
            {
                $("#area").append("<b>Tárgy:</b>&nbsp" + data.NEPTUNKOD_orarend.ora[i].targy + "<br><br>");

                $("#area").append("<b>Időpont:</b><br>&nbsp;Nap:&nbsp;"
                    + data.NEPTUNKOD_orarend.ora[i].idopont.nap + "<br>&nbsp;Tól:&nbsp;"
                + data.NEPTUNKOD_orarend.ora[i].idopont.tol + "<br>&nbsp;Ig:&nbsp;"
            + data.NEPTUNKOD_orarend.ora[i].idopont.ig + "<br><br>");

            $("#area").append("<b>Helyszín:</b>&nbsp;" + data.NEPTUNKOD_orarend.ora[i].helyszin + "<br></br>");

            $("#area").append("<b>Oktató:</b>&nbsp;" + data.NEPTUNKOD_orarend.ora[i].oktato + "<br><br>");

            $("#area").append("<b>Szak:</b>&nbsp;" + data.NEPTUNKOD_orarend.ora[i].szak + "<br><br>");

            $("#area").append("<b>Típus:</b>&nbsp;" + data.NEPTUNKOD_orarend.ora[i].tipus + "<br><br>");
            }

         });
    });
});
function content(divSelector, value) {
    document.querySelector(divSelector).innerHTML = value;
}

function insertBefore(el, referenceNode) {
    referenceNode.parentNode.insertBefore(el, referenceNode);
}

function limitText(text, limit) {
    var limitation = '...';
    var text_trim = text.trim();
    if(parseInt(text_trim.length) < parseInt(limit)){
        limitation = '';
    }
    var text_limited = text_trim.substring(0,limit)+limitation;
    return text_limited;
}

var url_params = window.location.search;
var url_params_get = new URLSearchParams(url_params);
var tipo_busca = url_params_get.get('tbm');
var termo_busca = url_params_get.get('q');
var tipo_busca1 = url_params_get.get('prmd');
var style_gc = document.createElement('style');
    style_gc.setAttribute('type', 'text/css');
    style_gc.innerText = 
    ' .cu-container {'+
    '     display: none;'+
    ' }'+
    ' #atvcap {'+
    '     display: none;'+
    ' }'+
    ' #extabar {'+
    '     display: none;'+
    ' }'+
    ' #rcnt {'+
    '     display: none;'+
    ' }'+
    ' .gc_link:hover {'+
    '     text-decoration: none; '+
    ' }'+
    ' .animate-loading-gc {'+
    '     position: relative;'+
    '     overflow: hidden;'+
    ' }'+
    ' .animate-loading-gc::before {'+
    '     content: "";'+
    '     display: block;'+
    '     position: absolute;'+
    '     left: -150px;'+
    '     top: 0;'+
    '     height: 100%;'+
    '     width: 150px;'+
    '     background: linear-gradient(110deg, transparent 0%, #f5f5f5 50%, transparent 100%);'+
    '     animation: loadingCG2 2s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;'+
    ' }'+
    ' @keyframes loadingCG2 {'+
    '     from {'+
    '          left: -150px;'+
    '     }'+
    '     to   {'+
    '          left: 100%;'+
    '     }'+
    ' }'+
    ' .tF2Cxc {'+
    //' .g > div > div > div {'+
    '     height: auto !important;'+
    ' }'+
    ' #result-stats {'+
    '     display: none;'+
    '     font-size: 13px;'+
    '     color: #8a8d94;'+
    ' }';

var show_body_refresh = 0;
function displayBody(){
    show_body_refresh += 1;
    var body = document.querySelector("body");
    
    if(body){
        (document.head).appendChild(style_gc);
        window.document.body.insertAdjacentHTML('afterbegin',
            '<div id="animate-loading-gc-block" style="color:blue; position: absolute; z-index: 9000; margin-top: 145px; width: 100%; background-color: #FFFFFF;">'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 355px; height: 19px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 569px; height: 24px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 590px; height: 61px; background-color: #eeeeee; margin-bottom: 30px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 355px; height: 19px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 569px; height: 24px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 590px; height: 61px; background-color: #eeeeee; margin-bottom: 30px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 355px; height: 19px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 569px; height: 24px; background-color: #eeeeee; margin-bottom: 8px;">'+
                    '&nbsp;'+
                '</div>'+
                '<div class="animate-loading-gc" style="margin-left: 180px; width: 590px; height: 61px; background-color: #eeeeee; margin-bottom: 30px;">'+
                    '&nbsp;'+
                '</div>'+
            '</div>'
        );

    }else{
        setTimeout(displayBody, 100);
    }
}

var show_display_refresh = 0;
function displayPage(){
    show_display_refresh += 1;
    var search_q = document.querySelector('input[name="q"]');
    var id_result = document.querySelector('#rcnt');

    var div_center = document.querySelector("#center_col");
    var result_stats = document.querySelector("#result-stats");
    var animate_loading_gc = document.querySelector("#animate-loading-gc-block");
    var div_quadro_gc = document.querySelector("#div_quadro_gc");

    if(search_q && id_result && div_center && tipo_busca==null){
        if(result_stats){
            //content('#result-stats','Ads <a target="_blank" class="gc_link" href="https://www.googloc.com/politicas/" style="color: #8a8d94;">googloc</a> sobre '+limitText(search_q.value, 25));
            content('#result-stats','');
        }
        if(div_quadro_gc){
            div_quadro_gc.style.setProperty('display', 'block');
        }
        if(result_stats){
            result_stats.style.setProperty('display', 'hidden');
        }
        id_result.style.setProperty('display', 'block');
        if(document.querySelector(".cu-container")){
            document.querySelector(".cu-container").style.setProperty('display', 'block');
        }
        
    }else{
        animate_loading_gc.style.setProperty('display', 'block');
        setTimeout(displayPage, 100);
    }
    animate_loading_gc.style.setProperty('display', 'none');
}

var show_result_refresh = 0;
function showResultGoogle(){
    show_result_refresh += 1;
    var search_q = document.querySelector('input[name="q"]');
    var search_q1 = document.querySelector('textarea[name="q"]');
    var id_result = document.querySelector('#rcnt');
    var div_center = document.querySelector("#center_col");
    var appbar = document.querySelector("#appbar");
    var appbar1 = document.querySelector(".appbar");
    var atvcap = document.querySelector("#atvcap");
    var result_stats = document.querySelector("#result-stats");
    var animate_loading_gc = document.querySelector("#animate-loading-gc-block");
    var search_tbm = url_params_get.get('tbm');

    if(search_q && id_result && div_center && tipo_busca==null){
        if(search_q.value==''){
            search_q = search_q1;
        }
        var elemento_resultado_inicio = document.createElement('div');
        elemento_resultado_inicio.id = "div_quadro_gc";
        elemento_resultado_inicio.style.setProperty('display', 'none');
        elemento_resultado_inicio.innerHTML = ''+
            //'<div style="font-family: Google Sans,arial,sans-serif; padding-top: 15px; padding-left: 7px; padding-bottom: 8px;">'+
            //    '<span style="color: #d3d3d3;">ads <a target="_blank" class="gc_link" href="https://www.googloc.com/politicas/" style="color: #d3d3d3; text-decoration: none;">googloc</a> '+limitText(search_q.value, 25)+'</span>'+
            //'</div>'+
            "<iframe id='pub_search' scrolling='no' name='pub_search' src='https://www.googloc.com/result.php?q="+encodeURIComponent(search_q.value)+"' style='width: 100%; min-height: 1500px; border: 0px;'></iframe>";
        
        var style_conteudo = getComputedStyle(div_center);
        var style_conteudo_marginleft = style_conteudo.marginLeft.split('px');
        style_conteudo_marginleft = parseInt(style_conteudo_marginleft[0])-5;

        if(appbar1){
            appbar1.prepend(elemento_resultado_inicio);
            document.getElementById("div_quadro_gc").style.setProperty('margin-top', '20px');
        }else if(appbar){
            appbar.parentNode.insertBefore(elemento_resultado_inicio, appbar);
            document.getElementById("div_quadro_gc").style.setProperty('margin-left', style_conteudo_marginleft+'px');
        }else{
            id_result.parentNode.insertBefore(elemento_resultado_inicio, id_result);
            document.getElementById("div_quadro_gc").style.setProperty('margin-left', style_conteudo_marginleft+'px');
        }
        
        document.getElementById("div_quadro_gc").style.setProperty('clear', 'both');
        document.getElementById("div_quadro_gc").style.setProperty('position', 'relative');
        document.getElementById("div_quadro_gc").style.setProperty('width', style_conteudo.width);

    }else{
        setTimeout(showResultGoogle, 100);
    }
}

if(tipo_busca==null && termo_busca!='*'  && tipo_busca1==null){
    setTimeout(showResultGoogle, 100);
    setTimeout(displayBody, 100);
    setTimeout(displayPage, 3500);
}
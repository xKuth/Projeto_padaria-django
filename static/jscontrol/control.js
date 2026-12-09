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

input_password.addEventListener('input', () => {
    const total = input_password.value
    const elements_regex = [ 
        { element: document.getElementById('min-upper'), RegExp: /[A-Z]/ },
        { element: document.getElementById('min-especial'), RegExp: /[^a-zA-z0-9]/ },
        { element: document.getElementById('min-caracter'), RegExp: /.{8,}/ },
        { element: document.getElementById('no-sequence'), RegExp: /^(?!.*(.)\1\1)[\s\S]*$/ },
    ]
    function sequence_number(input_password){
        let growing = true
        let decending = true
        if (input_password.length < 2 || elements_regex[3].test(true)) return false
        for (let i = 1; i < input_password.length ; i++){
        }
    }
    
    elements_regex.forEach(req => {
        const passou = req.RegExp.test(total)

        if(passou && passou.length != 1){
            req.element.classList.add('valid')
            
        
        }else{
            req.element.classList.remove('valid')
     
        }
    })

})
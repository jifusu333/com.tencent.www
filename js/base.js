$(function () {
    var currentLang = localStorage.getItem('currentLang') || 'zh-cn';

    // 【页头部分】
    (function () {
        let v = $(window).scrollTop();
        if (v != 0) {
            $('.wrap-head').stop().css({
                top: -72
            })
        }
    })()
    $('.logo a').addClass('logo_show');
    $('.head-nav .nav-item>.title').addClass('title_hover');
    $('.head-con .lang').addClass('lang_show');
    $('.head-con .lang>a').addClass('a_show');

    // 移入移出导航
    $('.head-nav').hover(function () {
            $('.nav-hook').show();
            $('.head-show').stop().animate({
                opacity: 1,
                height: 374 // 516 374
            }, 300)
        },
        function () {
            let v = $(window).scrollTop();
            $('.nav-hook').hide();
            $('.head-show').stop().animate({
                opacity: 0,
                height: 0
            }, 160)
        })

    // 导航列表移入移出
    $('.head-nav .nav-item').hover(function () {
        $(this).find('.nav-list').hide().show().addClass('list_hover');
        $(this).siblings('.nav-item').find('.nav-list').hide().removeClass('list_hover');
    }, function () {
        $('.head-nav .nav-item .nav-list').hide().removeClass('list_hover');
    })

    // 语言切换
    function initLangSwitch() {
        var $langBtns = $('.head-con .lang a');
        $langBtns.removeClass('current');
        if (currentLang === 'zh-cn') {
            $langBtns.eq(0).addClass('current');
        } else if (currentLang === 'zh-tw') {
            $langBtns.eq(1).addClass('current');
        } else if (currentLang === 'en') {
            $langBtns.eq(2).addClass('current');
        }
    }

    initLangSwitch();
    applyLang(currentLang);

    $('.head-con .lang a').click(function () {
        var $langBtns = $('.head-con .lang a');
        var index = $langBtns.index(this);
        var lang = 'zh-cn';
        if (index === 1) {
            lang = 'zh-tw';
        } else if (index === 2) {
            lang = 'en';
        }
        currentLang = lang;
        localStorage.setItem('currentLang', lang);
        initLangSwitch();
        applyLang(lang);
    });

    function applyLang(lang) {
        if (typeof navData !== 'undefined') {
            var data = navData[lang] || navData['zh-cn'];
            updateNavText(data);
        }
    }

    function updateNavText(data) {
        $('.head-nav .nav-item>.title').each(function (index) {
            if (data.nav && data.nav[index]) {
                $(this).text(data.nav[index].title);
            }
        });

        $('.head-nav .nav-item').each(function (navIndex) {
            var $subItems = $(this).find('.nav-list li a');
            $subItems.each(function (subIndex) {
                if (typeof navData !== 'undefined' && navData[currentLang] && 
                    navData[currentLang].nav && navData[currentLang].nav[navIndex] && 
                    navData[currentLang].nav[navIndex].sub && 
                    navData[currentLang].nav[navIndex].sub[subIndex]) {
                    $(this).text(navData[currentLang].nav[navIndex].sub[subIndex]);
                }
            });
        });
    }

    // 回到顶部按钮
    var $backToTop = $('.back-to-top');
    
    function toggleBackToTop() {
        var scrollTop = $(window).scrollTop();
        if (scrollTop > 300) {
            $backToTop.addClass('show');
        } else {
            $backToTop.removeClass('show');
        }
    }

    toggleBackToTop();

    $(window).scroll(function () {
        toggleBackToTop();
    });

    $backToTop.click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

})
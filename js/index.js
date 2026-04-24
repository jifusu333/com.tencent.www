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

    // 移入移出导航
    $('.head-nav').hover(function () {
            $('.nav-hook').show();
            $('.logo a').addClass('logo_show');
            $('.head-nav .nav-item>.title').addClass('title_hover');
            $('.head-con .lang').addClass('lang_show');
            $('.head-con .lang>a').addClass('a_show');
            $('.head-show').stop().animate({
                opacity: 1,
                height: 516
            }, 300)
        },
        function () {
            let v = $(window).scrollTop();
            $('.nav-hook').hide();
            $('.head-show').stop().animate({
                opacity: 0,
                height: 0
            }, 160, function () {
                if (v == 0) {
                    $('.logo a').removeClass('logo_show');
                    $('.head-nav .nav-item>.title').removeClass('title_hover');
                    $('.head-con .lang').removeClass('lang_show');
                    $('.head-con .lang>a').removeClass('a_show');
                }
            })
        })

    // 导航列表移入移出
    $('.head-nav .nav-item').hover(function () {
        $(this).find('.nav-list').show().addClass('list_hover');
        $(this).siblings('.nav-item').find('.nav-list').hide().removeClass('list_hover');

    }, function () {
        $('.head-nav .nav-item .nav-list').hide().removeClass('list_hover');
    })


    // 监听滚动事件
    let windowTop = 0;
    $(window).scroll(function () {
        let v = $(this).scrollTop();
        if (v == 0) {
            $('.wrap-head').css('backgroundColor', '');
            $('.head-con .lang').removeClass('lang_show');
            $('.head-con .lang>a').removeClass('a_show');
            $('.logo a').removeClass('logo_show');
            $('.head-nav .nav-item>.title').removeClass('title_hover');
        } else {
            $('.wrap-head').css('backgroundColor', '#fff');
            $('.logo a').addClass('logo_show');
            $('.head-nav .nav-item>.title').addClass('title_hover');
            $('.head-con .lang').addClass('lang_show');
            $('.head-con .lang>a').addClass('a_show');
        }

        if (v > windowTop) {
            $('.head-nav .nav-item').hide();
            $('.wrap-head').stop().css({
                top: -72
            })
            windowTop = v;
        } else {
            $('.head-nav .nav-item').show();
            $('.wrap-head').stop().css({
                top: 0
            })
            windowTop = v;
        }

    })


    // 【主体】
    // 连接 -共生未来
    setTimeout(function () {
        $('.banner-txt').animate({
            opacity: 1,
            top: 351
        })
        let word = 0;
        let timer = setInterval(function () {
            word++;
            if (word == 5) {
                word = 1;
                $('.banner-txt .banner-hook>ul').css('top', '0px')
            };

            $('.banner-txt .banner-hook>ul').animate({
                top: -(word * 81)
            })

        }, 2000)

    }, 500)


    // connect连接tab栏
    $('.connect-tab>.tab-list li').mouseenter(function () {
        $(this).addClass('current').siblings('li').removeClass('current');
        // tab内容
        let index = $(this).index();
        $('.connect-con>.con').eq(index).stop(0).fadeIn().siblings('.con').stop().fadeOut(0);
    })

    // rspbve轮播图-opacity
    let rbNum = 0;
    // 右按钮
    $('.rspbve-area>.slide-area .icon_arrow_r').click(function () {
        rbNum++;
        if (rbNum == $('.rspbve-area>.slide-area li').length) rbNum = 0;
        $('.rspbve-area>.slide-area li').eq(rbNum).stop().animate({
            opacity: 1
        }, 300).siblings('li').stop().animate({
            opacity: 0
        }, 300)
    })
    // 左按钮
    $('.rspbve-area>.slide-area .icon_arrow_l').click(function () {
        rbNum--;
        if (rbNum < 0) rbNum = $('.rspbve-area>.slide-area li').length - 1;
        $('.rspbve-area>.slide-area li').eq(rbNum).stop().animate({
            opacity: 1
        }, 300).siblings('li').stop().animate({
            opacity: 0
        }, 300)
    })
    // 自动播放
    let rbTimer = setInterval(function () {
        $('.rspbve-area>.slide-area .icon_arrow_r').click();
    }, 4000)


    // tasdvp轮播图-opacity
    let tdNum = 0;
    // 自动播放
    function tasdvp_slide(i) {
        tdNum++;
        if (tdNum == $('.tasdvp-area>.slide-area>.slide-list li').length) tdNum = 0;
        $('.tasdvp-area>.slide-area>.slide-list li').eq(tdNum).stop().animate({
            opacity: 1
        }, 300).siblings('li').stop().animate({
            opacity: 0
        }, 300)
        // 删 添 删 添 [效果不一般]
        $('.tasdvp-area>.slide-area>.slide-tab li').removeClass('active');
        $('.tasdvp-area>.slide-area>.slide-tab li').eq(tdNum).addClass('active');
        $('.tasdvp-area>.slide-area>.slide-tab li').removeClass('active');
        $('.tasdvp-area>.slide-area>.slide-tab li').eq(tdNum).addClass('active');
    }
    let tdTimer = setInterval(tasdvp_slide, 5000);
    // 点击小点
    $('.tasdvp-area>.slide-area>.slide-tab li').click(function () {
        clearInterval(tdTimer)
        tdNum = $(this).index() - 1;
        tasdvp_slide();
        tdTimer = setInterval(tasdvp_slide, 4000);
    })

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

    $(window).on('scroll.backToTop', function () {
        toggleBackToTop();
    });

    $backToTop.click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

})
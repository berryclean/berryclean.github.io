(() => {
  'use strict';
  let serial = 0;
  const mounts = new WeakMap();
  // Only local, static artwork goes into this template. Receipt contents use textContent.
  const artwork = (prefix) => `<div class="bc-rounds">
<img class="bc-night" fetchpriority="high" src="assets/bc.ab89a79cb5daee0952.webp" alt="">
<img class="bc-morning" fetchpriority="low" data-day-src="assets/bc.039f68ddbfa9e17700.webp" alt="">
<svg class="bc-ink-layer" viewBox="0 0 1024 1024" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="${prefix}barrel" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#613049"/>
<stop offset=".42" stop-color="#ab4762"/>
<stop offset=".8" stop-color="#d1556e"/>
<stop offset="1" stop-color="#a03250"/>
</linearGradient>
 <linearGradient id="${prefix}mitt" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#ffdae1"/>
<stop offset=".64" stop-color="#ffd1d9"/>
<stop offset="1" stop-color="#ea9aad"/>
</linearGradient>
 <linearGradient id="${prefix}gold" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#f3a449"/>
<stop offset=".7" stop-color="#ffe49c"/>
<stop offset="1" stop-color="#ffbd69"/>
</linearGradient>
</defs>
<g data-part="parent"><defs>
 <clipPath id="${prefix}writeGlass"><path d="M290 250H741V628H663L655 686Q651 711 603 711H421Q370 711 367 685L359 628H290Z"/></clipPath>
 <linearGradient id="${prefix}writeCuff" x2="0" y2="1">
  <stop stop-color="#ffdae1"/><stop offset=".58" stop-color="#ffccd6"/><stop offset="1" stop-color="#efa6ba"/>
 </linearGradient>
 <linearGradient id="${prefix}writeToe" x2=".3" y2="1">
  <stop stop-color="#ffe0e5"/><stop offset="1" stop-color="#ffc1d0"/>
 </linearGradient>
 <radialGradient id="${prefix}writeShade">
  <stop stop-color="#421626" stop-opacity=".42"/><stop offset="1" stop-color="#421626" stop-opacity="0"/>
 </radialGradient>
</defs>
<g clip-path="url(#${prefix}writeGlass)">
 <path fill="#f89fb5" d="M354 621H670V715H354Z"/>
<image class="bc-night bc-doll" x="304" y="269" width="414" height="483" preserveAspectRatio="none" href="assets/bc.ee8dd39661f05e520a.webp"/>
<image class="bc-morning bc-doll" x="306" y="272" width="411" height="480" preserveAspectRatio="none" data-day-src="assets/bc.c819f9278351624392.webp"/>
</g>
<g stroke="#380e2b" stroke-linecap="round" stroke-linejoin="round" fill="none">
 <path fill="#f89fb5" stroke="none" d="M364 641L371 685Q374 706 399 706L392 698Q371 684 378 649Z"/>
 <path d="M355 602L366 683Q369 711 415 711H601Q650 711 655 683L667 601" stroke-width="8.4"/>
</g>
<g data-part="features">
<g data-part="smug" fill="#360d25" stroke="#360d25" stroke-linecap="round" stroke-linejoin="round">
<g data-part="arches" fill="none" stroke-width="10.5"><path d="M438 501l29 15M586 501l-29 15"/></g>
<g data-part="glance">
<path d="M402 533L467 544Q462 584 431 582Q393 576 402 533M622 533L557 544Q562 584 593 582Q631 576 622 533" stroke-width="2"/>
<path fill="none" stroke-width="11" d="M392 530L468 543M632 530L556 543"/>
<g fill="#fff5ef" stroke="none"><ellipse cx="420" cy="547" rx="7.1" ry="7.7"/><ellipse cx="582" cy="550" rx="7.1" ry="7.7"/></g>
</g>
<path d="M481 578C484 594 500 594 512 582C525 594 541 594 543 578" fill="none" stroke-width="9.5"/>
</g>
<g data-part="brows">
<image class="bc-brow" x="425" y="498" width="31" height="18" preserveAspectRatio="none" href="data:image/webp;base64,UklGRsoCAABXRUJQVlA4WAoAAAAQAAAAHgAAEQAAQUxQSMMAAAABcJvtX5wArX+cwRramB2wlIzlEraSNs6Qozx2sIW0QDy43CAiFLhtoywH0TH8AmUhCRAqaaGsOgdUDLJCgNWNGsaAQUl+yBiXaliNizDznZO0tcu3ZU9gZwlh4MA2t2cwD0aCTIUqsN3rMDC9dDphLkZ3AqJsfGzbOsUTBcXfAJHIblvapk48+C8TrrRPmOQ0911wnYMZPrD8F+HT7eV/rfrZZC1R/FqVOBb8ftRsg1aMygCh+qC1FAwseLw/IKS8FQEAVlA4IOABAACQCwCdASofABIAPhUIg0EhBQFVBABRLGAWI+aHxhBFhXxnQd+u0qm5KL+m/iTqNfAr8oD0o/4zyrfO/+y9wb+Lfyj+0fkx++3KX/pyHbVbL8n8gQeTtv/H3BGOe932H4j+jhEWAAD+/b1GX/qf7Jvgu/3F/bzZv4h1aVJ2u19x9wqPZL3hRH4j2qn6WbFEGJf+4fIzWDFBIdojJPUJ9y9iTVR1jcsPdBmOCNy+l7/hLntcf7lP8/Xb4AiTUejtbrZoiVgFqeFTUIC+Ausf/69/FdQ3f/Kl+x0BeXh1iwED3pV1Jcqc4i3q355Jtm8UTpxgAa4827X/+qHHC/wXV77xcStzZ1gJ/M/4Q5z/VP/2kWnxDpJ9crRP/tsMP/pGv/0MsxZneBxnyJi/YiDSDYYi0d6AWDDkx52H/aC/vUYm+vp7ND6Es+T+kk3rClrXxrrHB4T6IrMHD0Vyqp959pvHF9/9dCWgP+vx/WT/a1vrhh6V12fenF0ILi42Qo7AGC8SwbX4VlbkciohNhFZTiXjMdJg79jwi/1QRTCMlc50jZ3Aiy0iPckfEjo79ilP/monKeYiacQZ4w4AexVWit1gVd/133D9c6ZM/5Q28M6sqYVszn1EzTdHO6xO/S+jAAA="/>
<image class="bc-brow" x="566" y="498" width="30" height="18" preserveAspectRatio="none" href="data:image/webp;base64,UklGRtACAABXRUJQVlA4WAoAAAAQAAAAHQAAEQAAQUxQSMEAAAABcBoAQBQBFXUQqOoOWGHBq2L1dsCLh4OA8Zd/hIhQ2LZtUwWFu4dzBQhAEaAIVJG2c7SkLuiAFeVSLQ4lRZ/tgDWT2p4Bdg06qpSo2GzOOyLs4DQWiIzmuh3JDj05AdMl07FpyWqYaESkhJmHIGDNwtXLb7WJjsvGEf1y1wup1u1MBKsyDtWkF5OOxGUkyVniOih34goWqBaVuEnF1/o4l67Ib9QMgS97sirw1P4/UXdRPowjpxiUgioS5kC58AoAAFZQOCDoAQAAkAsAnQEqHgASAD4VBoJBIQYDAAQAUSxgE6ZQj5PQZ0Qlk/UBY8syr+JuSP/sH4zfsBrImRF/x3lr+eP9V7gH8b/lH9+/J/9/+4A9hP9Oyxg8/uFiSq8reRus/LPq/+SO4xnZQgAA/pw+Q7UWdPaYSRikEHGlrw476wEIvssfuq8MkycB/JZAjRa6/503QYEcEDZ/06P7BMb/KkRKPVG/+VTvX9zH66fP6ZsKUQcHLg+SwacC0rHrSsfqX74QoI5+8Runmh95x//uayWtm/oYYKdPQ+fssgXWIn2SF8PYgvG5i2Wc8qR6taJcX5v6hmDCbEPagT/8arkyL0UP/AH6H/k9O0o9b/hSXmoP/Vr/jpge3GceIKRb+xXrhhk/uqvjQxykzKhbDYOCNq8xpPqBbUn+SHpuT5ys1cQ/AdBvVR8CHVBbwC36caWWIBoBjgbbZi2i2DIAwonrt6YFiSNVu/sxqeO3v9/vCe0Rrknj99UB3cTYHdxl7dP7QT1ycwtOwvkWGiJX5ROj5dhMKwOaHP/8+/6n8MI7r3iBRSiJszKc4FWv0IZExYciPm7kaa9Vzu4R1lBWVeQwmq+jDefeeReu35U5dK12YdTxXOiOs28Ww+z3aZB6vZKuRueY5ynZH/1W7icYAAA="/>
</g>
<g data-part="peepers">
<image class="bc-e" x="418" y="528" width="52" height="52" preserveAspectRatio="none" href="data:image/webp;base64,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"/>
<image class="bc-e" x="553" y="527" width="52" height="53" preserveAspectRatio="none" href="data:image/webp;base64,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"/>
</g>
<path data-part="happyEyes" d="M424 560q18-31 39 0m96 0q20-31 40 0" fill="none" stroke="#380e2b" stroke-width="9" stroke-linecap="round" opacity="0"/>
<image class="bc-smile" x="484" y="569" width="56" height="24" preserveAspectRatio="none" href="data:image/webp;base64,UklGRhgFAABXRUJQVlA4WAoAAAAQAAAANwAAFwAAQUxQSHEBAAABgJttbxAHqxbMkBpawg5cGTxWNvG1MEN8lIEd0mLaCD8PssSZCSLCgRtJkUNPxA29000eUZwAgOI+gELSYN3WaLKLxlGQNGXvflxf3hCCo/eux7NgP27/2/i4IQRHos01UEDttiMeYezxjh0Nc4z0+4UFtJ5ijAeTv6EeloTj3/eHESXSYiuTXz/3lOKA3AmRsU/Za0xlF0qK70D5aF6TGaZ8TEkdg6tBfLWMCjJmq8cYDtmXWRYx2QbfbAA2djp/UjlF1TT25Tk05aXdAaBshueyHyL/PSouCkdMQGfDdm1dgoKybjt7tihGRW8l0xyysc7e2e5ToLPOz2vSUse02CjKBlFY55fAvAYijdM29nj1TpK8KVMSck7m/fLhGdbpHMwEbayzufYFD2Y1iEff8pVBFpmT+N4IBbYGmrdNNbBoQc0nJQird2crx8TIJnE+1U8RlP1QY+bzTg0m/PISBkr8d9NfpThOMWxxKzLPKwAAVlA4IIADAADQFACdASo4ABgAPhUIg0EhBIFJBABRKAJ0ywjYflv4uexPVH7btaJtkjnpXsZj+NfiP1vPfX1gyXf2T8pPxV1EH8z/Hf9mf8znC/y7+gfjBqR3pT/Zv8B4t/gHnJ/3fpQfw33Ae0H8j/un+W9wH+Nfyn+8/1f9rv8F///pG9XP63exz+qoPGO6QkTxFnil2Tr3vZ1UdHVcmwaDuLUhSe8n5/gKcbtW7fBD5F+DJ3dgAPa+ryB1/OxH57torbpfFtWBjf5KSqoZxxVkaBH4fi0qaX9LHExcJVQ//hfuibQ0EB/MlgPJGl4Sic+XbawmyXzuimDSWTj7CtwxqlepNDvLZjBxXn0D9qQLnKlUvDuoT1aDPs+iGssWqFKgBd1oYG7F3RZcdBbTkyN5YK0Wxdk+YvC8spc05pHvxf+9spaCylAF2kWF+pTaE76MY7/d3NpFaPgf4IccPjqoZlPSuPPB8smkoeOIfwfKswuhpHjz62V9/vP/ZVFfx1kqBSUFkm553vqlFtPekCaU25ALe7m7qTqaFtSaAUpsi/Jn8uKwjgGnjtnzbSObIsbb6UscBFJppaxjLv/zOg5R/aArheq+5RotKvrxAsfJ3WiHD6KjXraPc0JqwULcZtCt5jSKjbbqrXXsXCzPBiTvQOf5oI16+GJ3iOcqpmCvWDclphgNJmlYI+Td169vjrHk9kb8Xua3y/yVe+UrO1eJ//c8QPRiQta0zv9G6cMkGn7YIb+sEZK2DHHSHT+m7FnFF4PuzXIIg+k05tb57fGM8h4vTa8qsoWoyBPRd1KdTKxQG+fn0cWUsNG02GbUEb5H3j0E4ec/sHPop5RPFMF6Tp5HH/xuHu/+53/69jxuefB/wJ1qm7gkDXSh5o8xWvpcKI9YpZ4SPpPy1cS/G6iuh2mSXndrOqEaUFEgzmQafqhi7uq+vyUvCg/trWQ9t06E3fOHV3HIMQrhhbN88tk0TllcetD0UGTuKZGrm9nfz35DDWZ2a1/EbCSRx2ybfCP/29dJM4bmx8t9/z/pWUoRvSoF2LjZAURGn3E5PN0nbe1GYTGbNSLZdAH+qLuNnI/+JkBqmUigxIMuaF1/4cG8p8T+jTzcfK/qvwtt9m1q7X4t7+5PVwoxTOp9HEbR4vLR0F2OwTRy7ZaBWX3anYGrDcKEZO/xzM2z/+X5tZnSgD6aGAAAAA=="/>
<g data-part="laugh" opacity="0">
<path fill="#58203b" d="M487 572Q511 581 536 572Q531 610 512 610T487 572"/>
<path fill="#ff89a8" d="M496 595q16-11 31 0-15 22-31 0Z"/>
</g>
</g>
</g>
<g data-part="edgePaper" stroke-linecap="round">
<path d="M425 724Q442 722 463 725L450 743Q435 749 411 754Z" fill="#f9edd4"/>
<path d="M406 761L425 723Q443 722 462 724" stroke="#673735" stroke-width="2.2" fill="none"/>
</g>
<g fill="none" stroke="#6b3843" stroke-width="4.7" stroke-linecap="round" stroke-linejoin="round">
 <path data-part="scribble" d="M450 754 Q455 749 457 746 C461 737 464 739 461 746 Q456 756 462 754 Q466 754 470 748 Q472 746 470 752 Q470 756 477 749 C485 741 479 752 482 753 Q485 754 490 748 Q493 746 492 752 T501 751 Q506 748 512 751"/>
 <path class="bc-scribble2" d="M456 766q14-4 23-1t18-1m9 1 12-1m13-12 6 5 12-13"/>
</g>
<ellipse cx="620" cy="748" rx="62" ry="11" fill="url(#${prefix}writeShade)"/>
<g data-part="writeRest" stroke-linecap="round" stroke-linejoin="round">
 <path fill="url(#${prefix}writeCuff)" d="M662 631C685 666 685 704 654 727C638 739 604 752 587 743C573 736 576 716 591 708C602 702 616 704 628 696Q641 687 646 676Q651 666 655 639Z"/>
 <path fill="#e698b0" opacity=".68" d="M671 659C690 713 632 741 595 740Q583 739 581 729C604 741 671 709 671 659Z"/>
 <path d="M662 633C685 666 685 704 654 727C638 739 604 752 587 743C573 736 576 716 591 708C602 702 616 704 628 696Q641 687 646 676" fill="none" stroke="#380e2b" stroke-width="7.6"/>
 <path d="M590 724Q595 715 611 714" fill="none" stroke="#fff2e8" stroke-width="5" opacity=".85"/>
</g>
<ellipse data-part="pawShade" cx="395" cy="735" rx="57" ry="14" fill="url(#${prefix}writeShade)"/>
<g data-part="arm" stroke="#380e2b" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round">
<path data-part="sleeve" fill="url(#${prefix}writeCuff)" stroke="none"/>
<path data-part="shadowLine" fill="#e698b0" opacity=".66" stroke="none"/>
<path data-part="armEdge" fill="none"/>
</g>
<g data-part="scribe">
<g data-part="twirl" opacity="0" fill="none" stroke-linecap="round" stroke="#ffde99" stroke-width="4"><path d="M-94-24 A97 97 0 0 1 -34-91M92 26 A96 96 0 0 1 49 83"/><path stroke="#fff9cc" stroke-width="2.5" d="M-87-55Q-79-71-59-84M95 41Q86 64 66 78"/></g>
<g data-part="fountain" transform="rotate(-37)" stroke="#39132c" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round">
 <path fill="url(#${prefix}gold)" d="M-12-42L-14-27 0 0 14-27 12-42Z"/>
 <path d="M0-24V-4" stroke-width="4"/>
 <path fill="url(#${prefix}barrel)" d="M-11-38L-18-161Q-19-178 0-179T18-161L11-38Z"/>
 <path fill="none" d="M7-157L5-98" stroke="#ffb79d" stroke-width="5"/>
 <path fill="url(#${prefix}gold)" d="M-18-158H18V-145H-18ZM-15-49H15V-37H-15Z" stroke-width="5"/>
 <path d="M-12-148v42" stroke-width="8" stroke="#f6c660"/>
 <path fill="url(#${prefix}gold)" d="M0-202Q4-186 19-185Q3-179 0-164Q-4-180-19-185Q-4-186 0-202Z" stroke-width="5"/>
</g>
<g data-part="fingers" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-27-4C-16-20 9-26 18-14C31 3 11 22-16 18Q-20 18-22 17" fill="url(#${prefix}writeToe)" stroke="#380e2b" stroke-width="6.4"/>
 <path d="M-12-6Q-5-11 3-11" stroke="#fff2e8" fill="none" stroke-width="4.8" opacity=".85"/>
</g>
</g>
<defs>
<linearGradient id="${prefix}mintSleeve" x1="0.15" y1="0" x2=".6" y2="1">
<stop stop-color="#f4f7e3"/>
<stop offset=".5" stop-color="#d5e7bf"/>
<stop offset="1" stop-color="#98b184"/>
</linearGradient>
<linearGradient id="${prefix}taroSleeve" x1="0" y1="0" x2=".13" y2="1">
 <stop stop-color="#f6e6f7"/><stop offset=".55" stop-color="#e8d0ef"/><stop offset="1" stop-color="#c59acb"/>
</linearGradient>
<linearGradient id="${prefix}taroSleeveTea" x2="0" y2="1">
 <stop stop-color="#d6b6db" stop-opacity="0"/><stop offset=".32" stop-color="#d6b6db"/><stop offset="1" stop-color="#d7b7dd"/>
</linearGradient>
<linearGradient id="${prefix}taroSleeveSide" x2="0" y2="1">
 <stop stop-color="#c69ecc" stop-opacity="0"/><stop offset=".32" stop-color="#c9a3ce"/><stop offset="1" stop-color="#d0a7d5"/>
</linearGradient>
<radialGradient id="${prefix}truffle" cx=".34" cy=".25" r=".72">
<stop stop-color="#c48a70"/>
<stop offset=".62" stop-color="#965947"/>
<stop offset="1" stop-color="#6d3940"/>
</radialGradient>
<linearGradient data-part="pinkPad" x1="0" y1="0" x2=".3" y2="1">
<stop stop-color="#ffa8ac"/>
<stop offset="1" stop-color="#e47387"/>
</linearGradient>
</defs>
<g data-part="crumbs" stroke="#753e2e" stroke-width="2.8" fill="#ffce83" opacity="0"><path d="M74 767l9-13 13 8-5 9Z"/><circle cx="113" cy="768" r="6"/><circle cx="65" cy="752" r="4"/><path d="M122 749l5-8 9 8-7 6Z"/></g>
<defs>
 <linearGradient id="${prefix}teaBase" x2="0" y2="1">
  <stop stop-color="#cbdcb6" stop-opacity="0"/><stop offset=".29" stop-color="#c4daab"/><stop offset=".81" stop-color="#a8c18c"/><stop offset="1" stop-color="#99b37f"/>
 </linearGradient>
 <linearGradient id="${prefix}teaPaw" x1=".24" y1=".23" x2=".5" y2=".92">
  <stop stop-color="#dcebc7"/><stop offset=".44" stop-color="#c3daab"/><stop offset="1" stop-color="#a0bc8c"/>
 </linearGradient>
 <clipPath id="${prefix}cleanCorners"><path d="M0 0H221V202H157V225L140 230L136 236Q110 245 85 236L82 230L65 225V202H0Z"/></clipPath>
</defs>
<g data-part="kids">
<g data-part="matcha" transform="translate(210 778)">
<ellipse class="bc-shade" cy="-4" rx="76" ry="10" fill="#361421" opacity=".30"/>
<g class="bc-junior">
<g transform="scale(.876) translate(-110.5 -254)">
<g fill="#361421"><ellipse data-part="contactL" rx="22" ry="4"/><ellipse data-part="contactR" rx="22" ry="4"/></g>
<g id="${prefix}feet" data-part="legs"><g data-part="shoeL"><g transform="scale(1 1)">
 <path data-part="legL" fill="url(#${prefix}teaPaw)" stroke="#381329" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
 <path data-part="padL" fill="#98b184" opacity=".72"/>
 <path data-part="shineL" fill="none" stroke="#f4f7e3" opacity=".65" stroke-width="3.4" stroke-linecap="round"/>
</g></g><g data-part="shoeR"><g transform="scale(-1 1)">
 <path data-part="legR" fill="url(#${prefix}teaPaw)" stroke="#381329" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
 <path data-part="padR" fill="#98b184" opacity=".72"/>
 <path data-part="shineR" fill="none" stroke="#f4f7e3" opacity=".65" stroke-width="3.4" stroke-linecap="round"/>
</g></g></g>
<g data-part="lift">
<path fill="#e2ecd5" d="M40 201L43 226C44 254 177 254 178 226L181 201Z"/>
<image class="bc-body" x="0" y="0" width="221" height="262" clip-path="url(#${prefix}cleanCorners)" href="assets/bc.3830b58dbdd3e9c6ed.png"/>
<path fill="url(#${prefix}teaBase)" fill-rule="evenodd" d="M46 185L49 225C51 248 170 248 172 225L175 185Z M87 192L79 201Q65 204 68 216Q69 226 84 228L86 235Q110 244 135 235L137 228Q155 226 154 215Q154 205 143 201L136 192Z"/>
<path d="M49 197L52 224Q52 228 57 230" stroke="#f4f7e3" opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M39 193L43 226C44 254 177 254 178 226L182 193" fill="none" stroke="#381329" stroke-width="5" stroke-linecap="round"/>
<g data-part="serious" opacity="0"><image width="221" height="262" data-work-src="assets/bc.243271b9d4733baa57.png"/><path d="M62 118Q74 128 92 129M129 129Q146 128 159 118M101 159Q110 154 120 159" stroke="#39152c" fill="none" stroke-width="6" stroke-linecap="round"/><path fill="#b6edff" stroke="#4e394a" stroke-width="2.6" d="M177 111q-16 23-1 23t1-23Z"/></g>
<g data-part="dusting" stroke="#40172d" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round">
<defs>
 <linearGradient id="${prefix}stick9" x2="1" y2="0">
<stop stop-color="#a54f36"/>
<stop offset=".6" stop-color="#f3ad66"/>
<stop offset="1" stop-color="#be634a"/>
</linearGradient>
 <linearGradient id="${prefix}plume9" x1="0" y1="0" x2=".3" y2="1">
<stop stop-color="#fff9e9"/>
<stop offset=".42" stop-color="#fff1dd"/>
<stop offset="1" stop-color="#ea8eaa"/>
</linearGradient>
 <linearGradient id="${prefix}plumeMid9" x1=".72" y1=".04" x2=".44" y2="1">
<stop stop-color="#fffaf1"/>
<stop offset=".5" stop-color="#ffd9cf"/>
<stop offset="1" stop-color="#ed839d"/>
</linearGradient>
</defs>
<ellipse data-part="dustShadow" stroke="none" fill="#542730" opacity="0" cx="0" cy="0" rx="32" ry="5"/>
<defs>
 <linearGradient id="${prefix}mintSleeveCup" x1="0" y1=".5" x2="1" y2=".5">
  <stop stop-color="#c4daab" stop-opacity="0"/><stop offset=".18" stop-color="#c4daab"/><stop offset=".58" stop-color="#bfd6a6"/><stop offset=".88" stop-color="#acc897"/><stop offset="1" stop-color="#abc794" stop-opacity="0"/>
 </linearGradient>
</defs>
<path fill="url(#${prefix}mintSleeveCup)" stroke="none" d="M123 167Q132 166 147 166Q159 171 173 166L172 191Q167 201 155 203L142 201 129 191Z"/>
<g data-part="restPaw" stroke="#381329" stroke-width="4.3">
 <path fill="url(#${prefix}mintSleeve)" d="M183 176C194 190 181 204 167 203C153 203 137 195 138 184C139 176 146 173 152 177Q157 174 161 178Q165 182 170 180"/>
 <path fill="#98b184" opacity=".54" stroke="none" d="M141 185C146 201 178 210 185 184Q178 196 165 195Q149 194 141 185"/>
 <path fill="none" stroke="#f4f7e3" stroke-width="3.5" d="M144 185q1-4 5-4"/>
</g>
<g data-part="grip" transform="translate(15 180)">
 <g data-part="duster" transform="rotate(-31)">
  <rect x="-6" y="-46" width="12" height="56" rx="6" fill="url(#${prefix}stick9)"/>
  <path d="M1-36v17" fill="none" stroke="#ffd597" stroke-width="2.9"/>
  <g transform="translate(0 -42)">
<g data-part="softTip">
   <path fill="url(#${prefix}plume9)" d="M-8 1Q-24-4-27-22L-31-19Q-35-38-25-46L-30-45Q-30-56-18-60Q-15-78-3-73Q7-85 17-69Q26-70 27-55Q36-48 31-34L28-35Q34-24 26-14L24-18Q21-4 9 1Z"/>
   <path d="M-13-5Q-29-19-17-44M14-6Q25-20 20-34" stroke="#ad546f" stroke-width="2.7" fill="none"/>
   <path fill="url(#${prefix}plumeMid9)" stroke="#ad546f" stroke-width="2.6" d="M-4 1Q-18-12-15-33L-11-28C-14-47-4-61 7-68Q15-59 12-42L16-44C18-29 16-11 5 0Z"/>
   <path d="M1 -5Q-4-22 6-47" fill="none" stroke="#cd7180" stroke-width="2.5"/>
   <path d="M-21-40Q-22-49-14-53M2-51Q4-57 7-58" fill="none" stroke="#fffdf6" stroke-width="4"/>
  </g>
</g>
  <path fill="#8c4651" d="M-12-45H12L8-33H-8Z"/>
  <rect x="-13" y="-47" width="26" height="8" rx="3" fill="url(#${prefix}gold)" stroke-width="3.2"/>
 </g>
</g>
<g stroke="#381329" stroke-width="4.3">
 <path data-part="dustArm" fill="url(#${prefix}mintSleeve)"/>
 <g data-part="dustFold">
  <path fill="#98b184" stroke="none" opacity=".56" d="M-13 3C-10 13 1 15 12 11Q3 11-1 9Q-9 9-13 3"/>
  <path fill="none" stroke="#f4f7e3" stroke-width="3.5" d="M-10-4Q-9-9-4-9"/>
  <path d="M8-13Q3-10 5-5" fill="none" stroke-width="3.4"/>
 </g>
</g>
</g>
<image class="bc-eyeL" x="65" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRuICAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggegIAAFAPAJ0BKhsAGwA+FQiDQSEFAQAEAFEtABOmUI4G8r/E3kz9wu4H7HVZrbAd6BgAHSdeTpcxKyr+IGiM/pP5EZZB8y/sX5Y6jTxxcT3nL/4HmP+Y/+L7gX8X/nX9z/on7Y8Zh+gAcUZOuI+R6uRpemLC4rCDmw9gJbPkVvIw9qV9br+AAP7jTQGTaYFHnBvowTtuSvv/9iEEJV6f0mlf283JJhoU8S+PpWJ7/oeHCkPLIBf/879WwWj5NuBEDHcBX/2frD3xAgeLNKeoOd1916nE0HjANeuMX+RX5Ff/fqRpO/eERwipsDVEM7jNPxPyy3UxLjhfIGv86qsrN/GjBUsNjL/qNctXgCvcRclLM2cViuNT//5jNVCWOMCvt++LI1NmJ+cds7EG86Sgf0jtxj4LU59uQfv+HMDLumeJ3cTly3fB1xAeHWRGuDkwh/krT+kmrRsc3f9pp1CUMTNuEPpKpsj7hJNQxv/7nPaeI9KRDK1/0BnI7R+2bGga8Mr3jxLAXtVzkvtvlHVz82senb+KHErl2eRcX4WerKXK8BRdcSFAgITj7ST8bn8PzwpkTStbembQB+7pkCIXXuGt8U/sLbZvyeKs9n6vPzjZqr6Mq0/2rwkAnzf+E63cR0+v3GG/wf/FLY81oZIG9Hllj1Qnecly/2g3wvgxlAvdxxLi3BtXeOf7DRWfLdMZixACXHHp/6zM/X/0ubZQn553m+0s5tMhSPUCVhFrOSjkpR3n/obE3puTS/JfPkBXrUPbu9M/wYlOR67l3+3ArpGHMUtSl7+IaQFdBYeieCbsCVV+v7I3Nl1CAL0VzPP5RYv9BqZgXLnOWdEAAAA="/>
<image class="bc-eyeR" x="130" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRt4CAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggdgIAANAOAJ0BKhsAGwA+FQiDQSEFAVUEAFEtQBOmUI6g8Y/GbkDNL+3j3AfrBvZnUgbyjWXK5n/E/h3+QGeu5KD+9flHqlP+e1GP+09Nb+38xn0R7AX8V/kf+D/L/+1ciB+oAen1BQrqT5ecdUP9lwkt4XecRCGPdaEZkqKjVNeaMwAA/vQvh/2MxBnSWiDCWmN8/9Djm4yR2zLRmJ9OKy0UI7RUNK8Swjf5u1x/gDCRZ/yQiflHHjlo7R6m9qs/EiFAbh+oSsBuix/ip0ZuIGVWBznln/mFN60ndsp5ndB20WSVbP/mbFoqKH+rst7f0YhaL6HCD/JUCoc9fav1mmDXChDq36wlQ/AGw4CacJDS/4X/zGaoRETARv98nIaH/5SB8/jdfGWWhdRPkLXfP3Ygz5a3f7/+OYK3nV/M4+kZqEvfzdUOHsro4m0fracjVKHLzRb/r4wLi7p/uh5kh3G5PXaw9rCpeVUPzjLFXxSV9xeRFpymKdS6oOKQZAWbscdqBdhdUEvyG0rv8sFWT+dhqVNB1w5JyVTF+p4/W2N9xO66oFF/31f5JB3x2OmZlw/4dTve8lifktb/OWXeOoYIiBiPsDPvg1Xcj3H/9iwa9JyJJK+f9sHDD73+SO+zGYCoEOof/OMdE0apDGkXy/lK0m4bf/Fg0f1lofwfzsa/GnPyE7wBaazyRA71schki1Z0Cuqhf7WSRcZogUM5odnd3Pi2CHCA2yTf+n8CMyUffHzQPEfXWOpuf8q7CSTPqziPY7P3kvUz781PDti7WB917XQRLyPv1yxv9iWcPobNWdyfa7XOzh1d/lLl5/ZjfYi6doKXbsgAAA=="/>
<path class="bc-lids" fill="none" stroke="#3c1632" stroke-linecap="round" stroke-width="4.25" opacity="0" d="M69 145q9 9 18 0m47 0q9 9 18 0"/>
</g>
<g data-part="toes"><use href="#${prefix}feet"/></g>
</g></g></g>
<g stroke-linejoin="round">
<g data-part="cleanShine" fill="#fff1bd" stroke="#9d5e45" stroke-width="1.6" opacity="0">
<path d="M0-15Q2-2 11 0Q2 1 0 15Q-2 1-11 0Q-2-2 0-15Z"/>
<path d="M18 -21q1 7 6 8-5 1-6 8-1-7-6-8 5-1 6-8Z"/>
</g>
</g>
<g data-part="taro" transform="translate(818 778)">
<ellipse class="bc-shade" cy="-4" rx="76" ry="10" fill="#361421" opacity=".30"/>
<defs>
 <clipPath id="${prefix}plumPlate"><path d="M0 0H221V204H155Q163 224 140 225L135 236Q110 242 86 236L81 226Q62 224 68 204H0Z"/></clipPath>
 <linearGradient id="${prefix}plumTea" x2="0" y2="1">
  <stop stop-color="#d6b6db"/><stop offset="1" stop-color="#bd93c7"/>
 </linearGradient>
 <linearGradient id="${prefix}plumFoot" x1=".4" y1="0" x2=".6" y2="1">
  <stop stop-color="#f6e6f7"/><stop offset=".5" stop-color="#e5c9eb"/><stop offset="1" stop-color="#c59acb"/>
 </linearGradient>
</defs>
<g data-part="heelShade" fill="#361421" opacity=".24" transform="scale(.876) translate(-110.5 -254)">
 <ellipse cx="52" cy="252.8" rx="18" ry="3.2"/><ellipse cx="169" cy="252.8" rx="18" ry="3.2"/>
</g>
<g class="bc-junior">
<g transform="scale(.876) translate(-110.5 -254)">
<path fill="#ead6e8" d="M39 198L43 227C46 253 175 253 178 227L182 198Z"/>
<path fill="url(#${prefix}plumTea)" d="M46 199L50 225C51 244 170 244 171 225L175 199Z"/>
<image class="bc-body" clip-path="url(#${prefix}plumPlate)" x="12" y="9" width="197" height="246" preserveAspectRatio="none" href="assets/bc.88b1a45460570d7563.webp"/>
<path d="M38.5 197L42.5 226C45 253 176 253 178.5 226L182.5 197" fill="none" stroke="#381329" stroke-width="4.8" stroke-linecap="round"/>
<path d="M46 201L48 219" stroke="#f6e6f7" stroke-width="3" opacity=".63" fill="none" stroke-linecap="round"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
 <path fill="url(#${prefix}taroSleeveTea)" d="M49 167Q62 163 79 172L88 196Q74 203 54 207L45 191Z"/>
 <path fill="url(#${prefix}taroSleeveSide)" d="M138 171Q154 163 175 173L175 202L165 207L138 202Z"/>
</g>
<g data-part="hug" stroke-linejoin="round" stroke-linecap="round" stroke="#3a162c" stroke-width="3.6">
 <path data-part="contact" stroke="none" fill="#6c4170" opacity=".28"/>
 <g data-part="bean" transform="translate(110 196) rotate(-6) scale(.965) translate(-110 -192)">
  <circle cx="85" cy="171" r="10.2" fill="#a36456"/>
<circle cx="134" cy="171" r="10.2" fill="#a36456"/>
  <circle cx="85" cy="171" r="5.3" fill="#f1aa96" stroke="none"/>
<circle cx="134" cy="171" r="5.3" fill="#f1aa96" stroke="none"/>
  <path d="M78 191C78 174 91 164.5 109 164.5S141 174 141 191C141 208 128 218 109 218S78 207 78 191Z" fill="url(#${prefix}truffle)"/>
  <path d="M115 168Q121 175 118 181M117 173l5-2M117 177l5-1" stroke="#66373b" stroke-width="1.5" fill="none"/>
  <path d="M90 176q2-4 9-5" stroke="#f9d9ad" stroke-width="3.2" opacity=".85"/>
  <ellipse cx="109.5" cy="198.8" rx="11.9" ry="9.4" fill="#ffe2b7" stroke="none"/>
  <path d="M91 187q4.5 6 9 0m19 0q4.5 6 9 0" fill="none" stroke-width="3.6"/>
  <path d="M106 195.5q3-1.5 7 0l-3.5 3Z" fill="#3b142e" stroke-width="2.1"/>
  <path d="M109.5 198v2q-2 4-4 1m4-1q1.5 4 4.5 1" fill="none" stroke-width="1.6"/>
  <path d="M90 195h4m31 0h4" stroke="#ffa397" stroke-width="4.2"/>
 </g>
 <g data-part="squeezeLeft" stroke-width="4.2">
  <path class="bc-paw" fill="url(#${prefix}taroSleeve)"/>
  <path class="bc-shadePaw" fill="#b78dbf" stroke="none" opacity=".45"/>
  <path class="bc-pawLight" stroke="#fff3ff" stroke-width="3.2" opacity=".9" fill="none"/>
 </g>
 <g data-part="squeezeRight" stroke-width="4.2" transform="translate(220 0) scale(-1 1)">
  <path class="bc-paw" fill="url(#${prefix}taroSleeve)"/>
  <path class="bc-shadePaw" fill="#b78dbf" stroke="none" opacity=".45"/>
  <path class="bc-pawLight" stroke="#fff3ff" stroke-width="3.2" opacity=".9" fill="none"/>
 </g>
</g>
<image class="bc-eyeL" x="65" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRrACAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggSAIAADANAJ0BKhsAGwA+FQiDQSEFAVUEAFEoAnTKEdF+AJMA6VPygLtZ+Ycnr2zZgvpNz5f415YF6yflHqSmoi/zvopZ0nk3/X+4B/FP6H/bPy64zD9FA89F/9l9+uVFq0OtuARY/RBJSnvqU5kk06nf8G4GAAD+8NmJH3EG8FKbXX+aU+h//YhgiqumaU6WLz+lZxM11kfsqVt4WwW83yn5OgY/YcXfYu9P5n4d2Ew26nL82378d+BsY6NKpNurJO1FriLGJ+85xeYpf9OPieJAQlDXG3xk5KBPg7smZ7zGyhc3R7eKXzQ/4h6icOOSODLFru5Tf8CrGV6x9h7InUyDBRCvD/AwZCq3y98Qyr4Pz9Gq//G8gyb/0f9OwyqsRvGKx+XdeN39a57nosKb80k9sO35L6UyZc3CxMQBeb+z4CZv9TfmrFANEFxmSSCruTTUFDaaf6msQl5T7NI6sv4WjJmr3S7U6ZbFgDrVLXJn8kI04h8CsCjxBL5ISbVgkhfdhAZz8Gxd0l/Nmqu/o56OCon9J+J2DUWCirlh2zVNW2p6LnZ45AjlBuaPqBZs1NWX7y0H7Jm/Q8TP96EAJbK0hseFOUYUM2tkbtzzdsg8eDB9daPQ9fv/5lAy9Mch/hr/1ylyv9fjOBgH0eXKDH/mov5zO6YDOIcAArVlXfDbHT/APKeY+/4G1TQmg8b2siezXnHZ0n//YeNNtPmv5eV08FQ6vfvRlJpoePyGMR7y8R6dEJic/B3V+j6ja4NaTptZP/ZyBqoHAAAA"/>
<image class="bc-eyeR" x="130" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRtQCAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggbAIAALAMAJ0BKhsAGwA+FQiDQSEFAVUEAFEoAnTKEcDeS8PTu4EAN5M8kC5q1z3+G/C+cedFV8gDwBorf9vy8fm//W+4F/Ev51/dfy8/vfIS/qAHmxl1uaC0tymqcGyH2yF7c6QcBRHxpPNuYUJSDZkAAP72iuj+mBfvB4u2cbCPnu//4mSVeHFP+bfbVPXIMcWTcwO3iHa+Id0fze7Z8q+u9/6dIuf27drzNceV7HP3/13ubZtdcEb6uNRN9lmhZn9uOke2La+P7/TkD4ebyRi/nh/09Wne7eH1phAU1hqazCtcX5Ri/1fM3Yme1QgFJ1NhNHzPdyN/ClCE3Ci3jpzqYni7twX/gYMl1ovy2fvwxYPwA/+N5ButOSAv+FEySbRprPa+1KhA3nuIZFzqQ2PZM8RjFsqBBGxHXNTOjhCbf+5/X4iVF/1Z58Ba9/7/+GM0zmaMvXn8kDoOC5xstn2n55QRGI1dAU3XP7xlmr3v9c4GX3zxsqqMpD+TGYxs3iYsrVbjhCn1NTMNka17218khbfzPLTBYy/RmzxRboE7z/T3lM/656dcA3yLY+ihXqaGHn46EESmg1KCgM7n+tt/7YOFzqUXr/q/+3v/9oKtx8t4Sts7esPZX35OqHX2+GvWJ1QyqN08S/2av9MkPFiWY92O5df+ZZY0eDm1UsvwXa39bfvSR/sPek/Lb2QqnfphmcCy79JGXH1/zmPIGgLrggk9OdQ4Uu191L/Sn7RrkP7hDEkMQnpKXStVcH6/3+d29psbv3jEk/V0XdzFP+d7GSuPhP42YmrDylHDWv5iwt/0ybn8TaBpAWf5AlAA"/>
<path class="bc-lids" fill="none" stroke="#3c1632" stroke-linecap="round" stroke-width="4.25" opacity="0" d="M69 145q9 9 18 0m47 0q9 9 18 0"/>
</g>
</g>
<g data-part="soles" transform="scale(.876) translate(-110.5 -254)" stroke-linecap="round" stroke-linejoin="round">
 <g data-part="bootL" transform="translate(0 0)">
  <path class="bc-instep" fill="url(#${prefix}plumFoot)"/>
  <path class="bc-soleTint" d="M37 233C38 240 47 249 54 247Q58 247 62 245Q57 245 55 240C50 231 43 226 37 233" fill="#b78dbf" opacity=".48"/>
  <path class="bc-toe" d="M61 228C56 216 42 213 36 223C27 236 41 252 51 252C59 252 64 248 74 243" fill="none" stroke="#381329" stroke-width="4.6"/>
  <path class="bc-toeLight" d="M41 226q3-5 9-4" fill="none" stroke="#fff3ff" stroke-width="3.3" opacity=".82"/>
 </g>
 <g data-part="bootR" transform="translate(221 0) scale(-1 1)">
  <path class="bc-instep" fill="url(#${prefix}plumFoot)"/>
  <path class="bc-soleTint" d="M37 233C38 240 47 249 54 247Q58 247 62 245Q57 245 55 240C50 231 43 226 37 233" fill="#b78dbf" opacity=".48"/>
  <path class="bc-toe" d="M61 228C56 216 42 213 36 223C27 236 41 252 51 252C59 252 64 248 74 243" fill="none" stroke="#381329" stroke-width="4.6"/>
  <path class="bc-toeLight" d="M41 226q3-5 9-4" fill="none" stroke="#fff3ff" stroke-width="3.3" opacity=".82"/>
 </g>
</g>
</g>
</g>
<g data-part="suds" stroke-linecap="round" stroke-width="3.5" opacity="0"><circle r="31" fill="#c3f5ff" fill-opacity=".32" stroke="#d6fbff"/><path d="M-21-7Q-19-17-9-21" stroke="white" fill="none" stroke-width="6"/><path d="M7 24Q18 22 22 10" stroke="#ffbbd6" fill="none"/></g>
<g data-part="pop" stroke="#fff1c7" stroke-width="6" stroke-linecap="round" opacity="0"><path d="M0-30v-17M0 30v17M30 0h17M-30 0h-17M22 22l13 13M-22-22l-13-13M22-22l13-13M-22 22l-13 13"/></g>
<g data-part="heart" opacity="0"><path fill="#fa779b" stroke="#50132d" stroke-width="4" d="M0 22Q-38-3-22-18Q-11-28 0-14Q12-28 23-17Q37-1 0 22Z"/><path d="M-17-8q1-6 6-6" stroke="#ffeadb" stroke-width="5" stroke-linecap="round" fill="none"/></g></svg>
<div class="bc-gleam">
</div>
</div>
<template class="bc-handoff"><div class="bc-nap">
<svg class="bc-ink-layer" viewBox="0 0 1024 1024" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient data-part="resultbarrel" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#613049"/>
<stop offset=".42" stop-color="#ab4762"/>
<stop offset=".8" stop-color="#d1556e"/>
<stop offset="1" stop-color="#a03250"/>
</linearGradient>
 <linearGradient id="${prefix}resultmitt" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#ffdae1"/>
<stop offset=".64" stop-color="#ffd1d9"/>
<stop offset="1" stop-color="#ea9aad"/>
</linearGradient>
 <linearGradient id="${prefix}resultgold" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#f3a449"/>
<stop offset=".7" stop-color="#ffe49c"/>
<stop offset="1" stop-color="#ffbd69"/>
</linearGradient>
</defs>
<defs>
<linearGradient id="${prefix}resultmintSleeve" x1="0.15" y1="0" x2=".6" y2="1">
<stop stop-color="#f4f7e3"/>
<stop offset=".5" stop-color="#d5e7bf"/>
<stop offset="1" stop-color="#98b184"/>
</linearGradient>
<linearGradient id="${prefix}resulttaroSleeve" x1="0" y1="0" x2=".13" y2="1">
 <stop stop-color="#f6e6f7"/><stop offset=".55" stop-color="#e8d0ef"/><stop offset="1" stop-color="#c59acb"/>
</linearGradient>
<linearGradient id="${prefix}resulttaroSleeveTea" x2="0" y2="1">
 <stop stop-color="#d6b6db" stop-opacity="0"/><stop offset=".32" stop-color="#d6b6db"/><stop offset="1" stop-color="#d7b7dd"/>
</linearGradient>
<linearGradient id="${prefix}resulttaroSleeveSide" x2="0" y2="1">
 <stop stop-color="#c69ecc" stop-opacity="0"/><stop offset=".32" stop-color="#c9a3ce"/><stop offset="1" stop-color="#d0a7d5"/>
</linearGradient>
<radialGradient id="${prefix}resulttruffle" cx=".34" cy=".25" r=".72">
<stop stop-color="#c48a70"/>
<stop offset=".62" stop-color="#965947"/>
<stop offset="1" stop-color="#6d3940"/>
</radialGradient>
<linearGradient data-part="resultpinkPad" x1="0" y1="0" x2=".3" y2="1">
<stop stop-color="#ffa8ac"/>
<stop offset="1" stop-color="#e47387"/>
</linearGradient>
</defs>
<image class="bc-night" href="assets/bc.c581ee31f21b677444.webp" x="0" y="0" width="1024" height="1024" preserveAspectRatio="none"/>
<image class="bc-morning" data-day-src="assets/bc.9fd1e801a45c4243d4.webp" x="0" y="0" width="1024" height="1024" preserveAspectRatio="none"/>
<ellipse cx="513" cy="726" rx="182" ry="18" opacity=".42" fill="#5b2d25"/>
<defs>
 <clipPath id="${prefix}serveGlass"><path d="M290 250H741V628H663L655 686Q651 711 603 711H421Q370 711 367 685L359 628H290Z"/></clipPath>
 <linearGradient id="${prefix}serveCuff" x2="0" y2="1">
  <stop stop-color="#ffdae1"/><stop offset=".58" stop-color="#ffccd6"/><stop offset="1" stop-color="#efa6ba"/>
 </linearGradient>
 <linearGradient id="${prefix}serveToe" x2=".3" y2="1">
  <stop stop-color="#ffe0e5"/><stop offset="1" stop-color="#ffc1d0"/>
 </linearGradient>
 <radialGradient id="${prefix}serveShade">
  <stop stop-color="#421626" stop-opacity=".42"/><stop offset="1" stop-color="#421626" stop-opacity="0"/>
 </radialGradient>
</defs>
<g clip-path="url(#${prefix}serveGlass)">
 <path fill="#f89fb5" d="M354 621H670V715H354Z"/>
<image class="bc-night" href="assets/bc.b73051889013f5f2ea.webp" x="300" y="262" width="425" height="500" preserveAspectRatio="none"/>
<image class="bc-morning" data-day-src="assets/bc.4753bbc046bde19c95.webp" x="300" y="262" width="425" height="500" preserveAspectRatio="none"/>
</g>
<g stroke="#380e2b" stroke-linecap="round" stroke-linejoin="round" fill="none">
 <path fill="#f89fb5" stroke="none" d="M364 641L371 685Q374 706 399 706L392 698Q371 684 378 649Z"/>
 <path d="M355 602L366 683Q369 711 415 711H601Q650 711 655 683L667 601" stroke-width="8.4"/>
</g>
<ellipse cx="620" cy="748" rx="62" ry="11" fill="url(#${prefix}serveShade)"/>
<g data-part="serveRest" stroke-linecap="round" stroke-linejoin="round">
 <path fill="url(#${prefix}serveCuff)" d="M662 631C685 666 685 704 654 727C638 739 604 752 587 743C573 736 576 716 591 708C602 702 616 704 628 696Q641 687 646 676Q651 666 655 639Z"/>
 <path fill="#e698b0" opacity=".68" d="M671 659C690 713 632 741 595 740Q583 739 581 729C604 741 671 709 671 659Z"/>
 <path d="M662 633C685 666 685 704 654 727C638 739 604 752 587 743C573 736 576 716 591 708C602 702 616 704 628 696Q641 687 646 676" fill="none" stroke="#380e2b" stroke-width="7.6"/>
 <path d="M590 724Q595 715 611 714" fill="none" stroke="#fff2e8" stroke-width="5" opacity=".85"/>
</g><g data-part="resultfeatures" class="bc-waiting">
<g data-part="resultbrows">
<image class="bc-brow" x="425" y="498" width="31" height="18" preserveAspectRatio="none" href="data:image/webp;base64,UklGRsoCAABXRUJQVlA4WAoAAAAQAAAAHgAAEQAAQUxQSMMAAAABcJvtX5wArX+cwRramB2wlIzlEraSNs6Qozx2sIW0QDy43CAiFLhtoywH0TH8AmUhCRAqaaGsOgdUDLJCgNWNGsaAQUl+yBiXaliNizDznZO0tcu3ZU9gZwlh4MA2t2cwD0aCTIUqsN3rMDC9dDphLkZ3AqJsfGzbOsUTBcXfAJHIblvapk48+C8TrrRPmOQ0911wnYMZPrD8F+HT7eV/rfrZZC1R/FqVOBb8ftRsg1aMygCh+qC1FAwseLw/IKS8FQEAVlA4IOABAACQCwCdASofABIAPhUIg0EhBQFVBABRLGAWI+aHxhBFhXxnQd+u0qm5KL+m/iTqNfAr8oD0o/4zyrfO/+y9wb+Lfyj+0fkx++3KX/pyHbVbL8n8gQeTtv/H3BGOe932H4j+jhEWAAD+/b1GX/qf7Jvgu/3F/bzZv4h1aVJ2u19x9wqPZL3hRH4j2qn6WbFEGJf+4fIzWDFBIdojJPUJ9y9iTVR1jcsPdBmOCNy+l7/hLntcf7lP8/Xb4AiTUejtbrZoiVgFqeFTUIC+Ausf/69/FdQ3f/Kl+x0BeXh1iwED3pV1Jcqc4i3q355Jtm8UTpxgAa4827X/+qHHC/wXV77xcStzZ1gJ/M/4Q5z/VP/2kWnxDpJ9crRP/tsMP/pGv/0MsxZneBxnyJi/YiDSDYYi0d6AWDDkx52H/aC/vUYm+vp7ND6Es+T+kk3rClrXxrrHB4T6IrMHD0Vyqp959pvHF9/9dCWgP+vx/WT/a1vrhh6V12fenF0ILi42Qo7AGC8SwbX4VlbkciohNhFZTiXjMdJg79jwi/1QRTCMlc50jZ3Aiy0iPckfEjo79ilP/monKeYiacQZ4w4AexVWit1gVd/133D9c6ZM/5Q28M6sqYVszn1EzTdHO6xO/S+jAAA="/>
<image class="bc-brow" x="566" y="498" width="30" height="18" preserveAspectRatio="none" href="data:image/webp;base64,UklGRtACAABXRUJQVlA4WAoAAAAQAAAAHQAAEQAAQUxQSMEAAAABcBoAQBQBFXUQqOoOWGHBq2L1dsCLh4OA8Zd/hIhQ2LZtUwWFu4dzBQhAEaAIVJG2c7SkLuiAFeVSLQ4lRZ/tgDWT2p4Bdg06qpSo2GzOOyLs4DQWiIzmuh3JDj05AdMl07FpyWqYaESkhJmHIGDNwtXLb7WJjsvGEf1y1wup1u1MBKsyDtWkF5OOxGUkyVniOih34goWqBaVuEnF1/o4l67Ib9QMgS97sirw1P4/UXdRPowjpxiUgioS5kC58AoAAFZQOCDoAQAAkAsAnQEqHgASAD4VBoJBIQYDAAQAUSxgE6ZQj5PQZ0Qlk/UBY8syr+JuSP/sH4zfsBrImRF/x3lr+eP9V7gH8b/lH9+/J/9/+4A9hP9Oyxg8/uFiSq8reRus/LPq/+SO4xnZQgAA/pw+Q7UWdPaYSRikEHGlrw476wEIvssfuq8MkycB/JZAjRa6/503QYEcEDZ/06P7BMb/KkRKPVG/+VTvX9zH66fP6ZsKUQcHLg+SwacC0rHrSsfqX74QoI5+8Runmh95x//uayWtm/oYYKdPQ+fssgXWIn2SF8PYgvG5i2Wc8qR6taJcX5v6hmDCbEPagT/8arkyL0UP/AH6H/k9O0o9b/hSXmoP/Vr/jpge3GceIKRb+xXrhhk/uqvjQxykzKhbDYOCNq8xpPqBbUn+SHpuT5ys1cQ/AdBvVR8CHVBbwC36caWWIBoBjgbbZi2i2DIAwonrt6YFiSNVu/sxqeO3v9/vCe0Rrknj99UB3cTYHdxl7dP7QT1ycwtOwvkWGiJX5ROj5dhMKwOaHP/8+/6n8MI7r3iBRSiJszKc4FWv0IZExYciPm7kaa9Vzu4R1lBWVeQwmq+jDefeeReu35U5dK12YdTxXOiOs28Ww+z3aZB6vZKuRueY5ynZH/1W7icYAAA="/>
</g>
<g data-part="resultpeepers">
<image class="bc-e" x="418" y="528" width="52" height="52" preserveAspectRatio="none" href="data:image/webp;base64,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"/>
<image class="bc-e" x="553" y="527" width="52" height="53" preserveAspectRatio="none" href="data:image/webp;base64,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"/>
</g>
<path data-part="resulthappyEyes" d="M424 560q18-31 39 0m96 0q20-31 40 0" fill="none" stroke="#380e2b" stroke-width="9" stroke-linecap="round" opacity="0"/>
<image class="bc-smile" x="484" y="569" width="56" height="24" preserveAspectRatio="none" href="data:image/webp;base64,UklGRhgFAABXRUJQVlA4WAoAAAAQAAAANwAAFwAAQUxQSHEBAAABgJttbxAHqxbMkBpawg5cGTxWNvG1MEN8lIEd0mLaCD8PssSZCSLCgRtJkUNPxA29000eUZwAgOI+gELSYN3WaLKLxlGQNGXvflxf3hCCo/eux7NgP27/2/i4IQRHos01UEDttiMeYezxjh0Nc4z0+4UFtJ5ijAeTv6EeloTj3/eHESXSYiuTXz/3lOKA3AmRsU/Za0xlF0qK70D5aF6TGaZ8TEkdg6tBfLWMCjJmq8cYDtmXWRYx2QbfbAA2djp/UjlF1TT25Tk05aXdAaBshueyHyL/PSouCkdMQGfDdm1dgoKybjt7tihGRW8l0xyysc7e2e5ToLPOz2vSUse02CjKBlFY55fAvAYijdM29nj1TpK8KVMSck7m/fLhGdbpHMwEbayzufYFD2Y1iEff8pVBFpmT+N4IBbYGmrdNNbBoQc0nJQird2crx8TIJnE+1U8RlP1QY+bzTg0m/PISBkr8d9NfpThOMWxxKzLPKwAAVlA4IIADAADQFACdASo4ABgAPhUIg0EhBIFJBABRKAJ0ywjYflv4uexPVH7btaJtkjnpXsZj+NfiP1vPfX1gyXf2T8pPxV1EH8z/Hf9mf8znC/y7+gfjBqR3pT/Zv8B4t/gHnJ/3fpQfw33Ae0H8j/un+W9wH+Nfyn+8/1f9rv8F///pG9XP63exz+qoPGO6QkTxFnil2Tr3vZ1UdHVcmwaDuLUhSe8n5/gKcbtW7fBD5F+DJ3dgAPa+ryB1/OxH57torbpfFtWBjf5KSqoZxxVkaBH4fi0qaX9LHExcJVQ//hfuibQ0EB/MlgPJGl4Sic+XbawmyXzuimDSWTj7CtwxqlepNDvLZjBxXn0D9qQLnKlUvDuoT1aDPs+iGssWqFKgBd1oYG7F3RZcdBbTkyN5YK0Wxdk+YvC8spc05pHvxf+9spaCylAF2kWF+pTaE76MY7/d3NpFaPgf4IccPjqoZlPSuPPB8smkoeOIfwfKswuhpHjz62V9/vP/ZVFfx1kqBSUFkm553vqlFtPekCaU25ALe7m7qTqaFtSaAUpsi/Jn8uKwjgGnjtnzbSObIsbb6UscBFJppaxjLv/zOg5R/aArheq+5RotKvrxAsfJ3WiHD6KjXraPc0JqwULcZtCt5jSKjbbqrXXsXCzPBiTvQOf5oI16+GJ3iOcqpmCvWDclphgNJmlYI+Td169vjrHk9kb8Xua3y/yVe+UrO1eJ//c8QPRiQta0zv9G6cMkGn7YIb+sEZK2DHHSHT+m7FnFF4PuzXIIg+k05tb57fGM8h4vTa8qsoWoyBPRd1KdTKxQG+fn0cWUsNG02GbUEb5H3j0E4ec/sHPop5RPFMF6Tp5HH/xuHu/+53/69jxuefB/wJ1qm7gkDXSh5o8xWvpcKI9YpZ4SPpPy1cS/G6iuh2mSXndrOqEaUFEgzmQafqhi7uq+vyUvCg/trWQ9t06E3fOHV3HIMQrhhbN88tk0TllcetD0UGTuKZGrm9nfz35DDWZ2a1/EbCSRx2ybfCP/29dJM4bmx8t9/z/pWUoRvSoF2LjZAURGn3E5PN0nbe1GYTGbNSLZdAH+qLuNnI/+JkBqmUigxIMuaF1/4cG8p8T+jTzcfK/qvwtt9m1q7X4t7+5PVwoxTOp9HEbR4vLR0F2OwTRy7ZaBWX3anYGrDcKEZO/xzM2z/+X5tZnSgD6aGAAAAA=="/>
<g data-part="resultlaugh" opacity="0">
<path fill="#58203b" d="M487 572Q511 581 536 572Q531 610 512 610T487 572"/>
<path fill="#ff89a8" d="M496 595q16-11 31 0-15 22-31 0Z"/>
</g>
</g>
<defs>
 <linearGradient id="${prefix}resultstock" x1="0" y1="0" x2=".23" y2="1">
<stop stop-color="#fff9e8"/>
<stop offset=".86" stop-color="#f7e5ca"/>
<stop offset="1" stop-color="#edd4b4"/>
</linearGradient>
 <linearGradient id="${prefix}resultteaSide" x2="1" y2="0">
<stop stop-color="#ffdee3"/>
<stop offset=".43" stop-color="#ffb4c6"/>
<stop offset="1" stop-color="#e884a0"/>
</linearGradient>
</defs>
<g class="bc-basepose" fill="none" stroke="#3d102b" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round">
 <g class="bc-present bc-proud">
  <path fill="url(#${prefix}serveCuff)" stroke-width="7.6" d="M361 641C317 633 270 587 267 550C265 522 294 507 310 538C323 564 342 581 369 588"/>
  <path d="M283 572Q303 609 349 629Q311 618 283 572" fill="#e698b0" stroke="none"/>
  <g class="bc-sheet" transform="rotate(-7 212 420)">
   <path fill="url(#${prefix}resultstock)" stroke-width="6.7" d="M93 286L105 292 118 285 132 292 146 285 160 292 174 285 188 292 202 285 216 292 230 285 244 292 258 285 272 292 286 285 300 292 313 286C307 360 310 446 304 544L291 538 278 545 264 538 250 545 236 538 222 545 208 538 194 545 180 538 166 545 152 538 138 545 124 538 110 545 96 538 83 544Q97 409 93 286Z"/>
   <g stroke="none" text-anchor="middle" fill="#552337" font-family="nunito,system-ui" font-weight="850">
<text font-size="25" y="324" x="203" font-family="fraunces,Georgia">berryclean</text>
   <g class="bc-entries" font-size="19" text-anchor="start">
</g>
   <text class="bc-sum" x="108" y="517" font-size="26" text-anchor="start">
</text>
</g>
   <path d="M113 337H290 M108 483H274" stroke-width="2.5" stroke-dasharray="5 7" stroke="#a78071"/>
   <path class="bc-stamp" d="M238 504l14 13 29-34" stroke="#c63863" stroke-width="9"/>
  </g>
  <path fill="url(#${prefix}resultmitt)" stroke-width="7" d="M319 551C314 517 282 495 268 512C252 532 281 554 304 558"/>
  <path d="M274 521q2-6 11-5" stroke="#fff1eb" stroke-width="5"/>
 </g>
</g>
<g class="bc-readybaby">
<ellipse cx="206" cy="770" rx="85" ry="12" fill="#421626" opacity=".32"/>
<g transform="translate(206 774) scale(.78) translate(-110 -254)">
<image class="" href="assets/bc.5e05bf6413e574f644.webp" x="0" y="0" width="221" height="262" preserveAspectRatio="none"/>
<g class="bc-babyEyes">
<image class="" href="data:image/webp;base64,UklGRggEAABXRUJQVlA4WAoAAAAQAAAA3AAABQEAQUxQSFgAAAABDzD/ERGCbW1tTQiGkpEYTUZzFEawzL76O4RSI/qvyG3bhjnPjk+Yf8vYveINgkQUrCyCDIINrJAJvowb5jJeCP1U7szL3XGZd5Oh0DtNRO1fiP/pczsMVlA4IIoDAADwIgCdASrdAAYBPhUKhEGhBBbNFgQAUS0t3C7AI/pX+Aaw/0v8gOU325IQf2L8sd0A+1XgAfrJ+uXCAfrH1gHoAfqb6ZPsN/sl+zPsv3bj9V5NT1wx9n46aIz+jfkBkn/8Zotn5R697zu/2nys/HP+39wD+O/zH/OfmZxnn67BItzPQEZddOXF5noCMuunLi8z0BGXXTlxeZ6AjLrpy4vM9ARl105cXmegIy66cuLzPQEZdQF/FUIPUg2/qIoBfdRSea6XtADSxGwZfdVKwl9A6BOTNCM5xViYJwYfcGD1SzQBuz8JMvhzdyQb0W20sAT/P3VSsRsGX3SgcXmegIy66cuLzPQEZddOXF5noCMuunLi8z0BGXXTlxeZ6AjLrhAA/v/61iAAACI//+eb1+md+FeBSQcPFO/0tJAGfKaeq85jym73bp31IWzGT4bW6xjK4rhvV8qvhvsKH+DzsiYd3AvDR/imM6DXKc1nww/wu0WLH38hP5+PsVchM9Rjvk//iMa5/EVDHPZ4TDsyf/eLx0m5zsGSK8PJ5asvaZtwXAtUsyEBq/3pAD9v0vPovRlljS2p/8V8Ow55/9UCX2Fr1jnVEPw3K/ZUaDJNocaBqcvEV6x9s5+MptYUPHvRw4XJ9r4rRddk2WCzB5bbsy/8uw32wtC8Wf37t3dmN+6Nh5f/g4l2To2uUCDgbgxwjv0t/89TX4Anskz8p7sW3y4MRaMzANUCrsQxb+7nzDn/mM/+pxB+RMHpbQGiKRBMs0Apf5KrNpSP3O7yPzgWZ7kryBEWrGBcXstDmvxSxrLptMT6qSvmSvIg7np0lNr1JPQ0Y8glZTpWX54/7Fj9c89nu0PJXK56A0MYqSo7rgiow8sup3LhSNpijKXFh6lsGx/2DgOwF03t7MIPvIFcjgIjRnmTX5eQRAM154P2cBAjXx9CP/V8v78FU6n+f1sFo0wh5KdTawvZ5mzb/5Zv1wWE/YeMf5bUUkDMZkqP9EcXmc8safURDzhbU1v8C+33hSzIo/9RWeXI7aLJoSl81O7ht/VggRCU/qXSRNU2knF1gY7Osn7MZLykBNuiq9kSlBNERYJ30lVeo/D+MVAD2zuAxgSo+PKKo2X9P5OETI3Fw4Qzm2W6GbXITLVc2MeB2vP+8ZqXlPH/efGIxBso70mJptunj6riIvwR/ngIsswSxnAhCrAAAAAAAAA=" x="0" y="0" width="221" height="262" preserveAspectRatio="none"/>
<image class="" href="data:image/webp;base64,UklGRiYEAABXRUJQVlA4WAoAAAAQAAAA3AAABQEAQUxQSFgAAAABDzD/ERGCbWxbUVg1tARKldIshRII3W/KHmpE/xW5bdsw59nxCfGPGXHOcbscrBk8ZNhApgugMzJhrmOHpY4b3DjVO/P27jiArvPePOS971r/Is7iMzsEVlA4IKgDAADwIwCdASrdAAYBPhUKhEGhBCaBDAQAUS0t3C7AI/kD+AacXzb8iPYEqL87v+z6h+Rn+A7QHiPf1X8Zu1f5gP13/WbhAP2A6wD0AP0A9MP2Lf2c/aX2a7lX+DX65dm/1u9hcnl93zif9F/HnJYf0b8sP6N+s2vM6iXkv/JX+f9wb+I/y3/Pf2D92/8ByDv7YBCLmb6mviIPPr4iDz6+Ig8+viIPPr4iDz6+Ig8+viIPPr4iDz6+Ig8+viIPPr4iDz6+Ig8+vMJhGwB/Xd84j2bHkoV1jR+j7gu/8dWRjZ4Wi9KWo+ZGhRbC7v7pEfB8ENpuXLyenBOgx5f8KJwd115gj+AbPM31NfEQefXxEHn18RB59fEQefXxEHn18RB59fEQefXxEHmwAAD+//rWIAAAE5//5wH3x4te3/91lb3/sByikftZnA6WjiF1pdluNzhqBRS1UCr2wbiGh/lhZCPSwwK5O5rMmXdhOBN/7T0Vd2klOLvVOP3TPaXCa/w1kSd4l/ATGP6ojORhqK/0yW8sSfXQDgY9//5cWOuTmZAp/nh48GXIbb06ejJy85br26Q0pCAzlV9H2LC+GbY6Yqb/r0soi8x9jGR/DkaFU8l4wMEwPj5nKjbqz6FAxR+dPYB/uifhyIkUcoA4XXcyCQ8z8SHO/8L7/AxXt/KEyUQ6SswkcH7Rip1hsGVKtKVUt2N1Jv/7nX+BM5sWZP96WJMLqN25YEcpUJ8dusJPYGoGUDVu1w6NFXfsxnG1BOMGzhC3K183ihRHaWuzbJv/39GvJ2xwwQjbd3O9+RwVjWYhNdyWLH4gt1ZlAgIta6Ciww33LrSf/8Up//8dXh22/XMCS8TP+oMsTX8CaiP0ALHmkexy/z/mWD+Ouc0L7nke8pttBD/gH7Xk1NdLGB2h9GBhykI8ZcTt86L1Lmzf/Xo3kmflJQsTSNoQz72sjPthz1rz/fVSGHutfcNaedUwxy/cIc2QfVH2z6ZR9+RzPKtx3TlrGWfdaSs7CMjJKocsenTPjtAKl6w63U9ddOUAKB65lQ/cvYnDBd0g+fOpswI7+ZeIipzjhxFjZs5mvQX4iWdkHXdSnIDcE9fE1Y9afVg18lBik0KFSC/xh78jXj+u8Hx+M5jgmoL0UJQn/I/l7c1vkIhXODHV3Dir1TdjVMoLnW33cBe9T8y/QumAIwyY3o3PnETP5BWiNf+Ttw90PKY/+fzqFmRfuPL7igHI4rg7o6AAAAAAAAA=" x="0" y="0" width="221" height="262" preserveAspectRatio="none"/>
</g>
<path class="bc-sleepyLids" opacity="0" stroke="#39102e" stroke-width="5" stroke-linecap="round" fill="none" d="M68 144q9 10 20 0m45 0q10 10 20 0"/>
<g data-part="resultdusting" stroke="#40172d" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round">
<defs>
 <linearGradient id="${prefix}resultstick9" x2="1" y2="0">
<stop stop-color="#a54f36"/>
<stop offset=".6" stop-color="#f3ad66"/>
<stop offset="1" stop-color="#be634a"/>
</linearGradient>
 <linearGradient id="${prefix}resultplume9" x1="0" y1="0" x2=".3" y2="1">
<stop stop-color="#fff9e9"/>
<stop offset=".42" stop-color="#fff1dd"/>
<stop offset="1" stop-color="#ea8eaa"/>
</linearGradient>
 <linearGradient id="${prefix}resultplumeMid9" x1=".72" y1=".04" x2=".44" y2="1">
<stop stop-color="#fffaf1"/>
<stop offset=".5" stop-color="#ffd9cf"/>
<stop offset="1" stop-color="#ed839d"/>
</linearGradient>
</defs>
<ellipse data-part="resultdustShadow" stroke="none" fill="#542730" opacity="0" cx="0" cy="0" rx="32" ry="5"/>
<defs>
 <linearGradient id="${prefix}resultmintSleeveCup" x1="0" y1=".5" x2="1" y2=".5">
  <stop stop-color="#c4daab" stop-opacity="0"/><stop offset=".18" stop-color="#c4daab"/><stop offset=".58" stop-color="#bfd6a6"/><stop offset=".88" stop-color="#acc897"/><stop offset="1" stop-color="#abc794" stop-opacity="0"/>
 </linearGradient>
</defs>
<path fill="url(#${prefix}resultmintSleeveCup)" stroke="none" d="M123 167Q132 166 147 166Q159 171 173 166L172 191Q167 201 155 203L142 201 129 191Z"/>
<g data-part="resultrestPaw" stroke="#381329" stroke-width="4.3">
 <path fill="url(#${prefix}resultmintSleeve)" d="M183 176C194 190 181 204 167 203C153 203 137 195 138 184C139 176 146 173 152 177Q157 174 161 178Q165 182 170 180"/>
 <path fill="#98b184" opacity=".54" stroke="none" d="M141 185C146 201 178 210 185 184Q178 196 165 195Q149 194 141 185"/>
 <path fill="none" stroke="#f4f7e3" stroke-width="3.5" d="M144 185q1-4 5-4"/>
</g>
<g class="bc-mitten" data-part="resultgrip" transform="translate(15 180)">
 <g class="bc-inhand" data-part="resultduster" transform="rotate(-31)">
  <rect x="-6" y="-46" width="12" height="56" rx="6" fill="url(#${prefix}resultstick9)"/>
  <path d="M1-36v17" fill="none" stroke="#ffd597" stroke-width="2.9"/>
  <g transform="translate(0 -42)">
<g data-part="resultsoftTip">
   <path fill="url(#${prefix}resultplume9)" d="M-8 1Q-24-4-27-22L-31-19Q-35-38-25-46L-30-45Q-30-56-18-60Q-15-78-3-73Q7-85 17-69Q26-70 27-55Q36-48 31-34L28-35Q34-24 26-14L24-18Q21-4 9 1Z"/>
   <path d="M-13-5Q-29-19-17-44M14-6Q25-20 20-34" stroke="#ad546f" stroke-width="2.7" fill="none"/>
   <path fill="url(#${prefix}resultplumeMid9)" stroke="#ad546f" stroke-width="2.6" d="M-4 1Q-18-12-15-33L-11-28C-14-47-4-61 7-68Q15-59 12-42L16-44C18-29 16-11 5 0Z"/>
   <path d="M1 -5Q-4-22 6-47" fill="none" stroke="#cd7180" stroke-width="2.5"/>
   <path d="M-21-40Q-22-49-14-53M2-51Q4-57 7-58" fill="none" stroke="#fffdf6" stroke-width="4"/>
  </g>
</g>
  <path fill="#8c4651" d="M-12-45H12L8-33H-8Z"/>
  <rect x="-13" y="-47" width="26" height="8" rx="3" fill="url(#${prefix}resultgold)" stroke-width="3.2"/>
 </g>
</g>
<g stroke="#381329" stroke-width="4.3">
 <path data-part="resultdustArm" fill="url(#${prefix}resultmintSleeve)"/>
 <g data-part="resultdustFold">
  <path fill="#98b184" stroke="none" opacity=".56" d="M-13 3C-10 13 1 15 12 11Q3 11-1 9Q-9 9-13 3"/>
  <path fill="none" stroke="#f4f7e3" stroke-width="3.5" d="M-10-4Q-9-9-4-9"/>
  <path d="M8-13Q3-10 5-5" fill="none" stroke-width="3.4"/>
 </g>
</g>
</g>
</g>
</g>
<g class="bc-tired">
<ellipse cx="196" cy="773" rx="119" ry="11" fill="#39152b" opacity=".31"/>
<image class="bc-flat" href="assets/bc.0bd6bddf32ae4034a7.webp" x="74" y="622" width="248" height="154" preserveAspectRatio="none"/>
</g>
<g class="bc-dropped">
<ellipse cx="288" cy="787" rx="52" ry="6" fill="#421626" opacity=".26"/>
<g transform="translate(324 784) scale(.74)" fill="none" stroke="#40172d" stroke-width="4" stroke-linejoin="round">
<g data-part="resultlooseBrush" transform="rotate(-80)">
  <rect x="-6" y="-46" width="12" height="68" rx="6" fill="url(#${prefix}resultstick9)"/>
  <path d="M1-36v17" fill="none" stroke="#ffd597" stroke-width="2.9"/>
  <g transform="translate(0 -42)">
<g data-part="resulttuft">
   <path fill="url(#${prefix}resultplume9)" d="M-8 1Q-24-4-27-22L-31-19Q-35-38-25-46L-30-45Q-30-56-18-60Q-15-78-3-73Q7-85 17-69Q26-70 27-55Q36-48 31-34L28-35Q34-24 26-14L24-18Q21-4 9 1Z"/>
   <path d="M-13-5Q-29-19-17-44M14-6Q25-20 20-34" stroke="#ad546f" stroke-width="2.7" fill="none"/>
   <path fill="url(#${prefix}resultplumeMid9)" stroke="#ad546f" stroke-width="2.6" d="M-4 1Q-18-12-15-33L-11-28C-14-47-4-61 7-68Q15-59 12-42L16-44C18-29 16-11 5 0Z"/>
   <path d="M1 -5Q-4-22 6-47" fill="none" stroke="#cd7180" stroke-width="2.5"/>
   <path d="M-21-40Q-22-49-14-53M2-51Q4-57 7-58" fill="none" stroke="#fffdf6" stroke-width="4"/>
  </g>
</g>
  <path fill="#8c4651" d="M-12-45H12L8-33H-8Z"/>
  <rect x="-13" y="-47" width="26" height="8" rx="3" fill="url(#${prefix}resultgold)" stroke-width="3.2"/>
 </g>
</g>
</g>
<g data-part="resulttaro" transform="translate(818 778)">
<ellipse class="bc-shade" cy="-4" rx="76" ry="10" fill="#361421" opacity=".30"/>
<defs>
 <clipPath id="${prefix}resultplumPlate"><path d="M0 0H221V204H155Q163 224 140 225L135 236Q110 242 86 236L81 226Q62 224 68 204H0Z"/></clipPath>
 <linearGradient id="${prefix}resultplumTea" x2="0" y2="1">
  <stop stop-color="#d6b6db"/><stop offset="1" stop-color="#bd93c7"/>
 </linearGradient>
 <linearGradient id="${prefix}resultplumFoot" x1=".4" y1="0" x2=".6" y2="1">
  <stop stop-color="#f6e6f7"/><stop offset=".5" stop-color="#e5c9eb"/><stop offset="1" stop-color="#c59acb"/>
 </linearGradient>
</defs>
<g data-part="resultheelShade" fill="#361421" opacity=".24" transform="scale(.876) translate(-110.5 -254)">
 <ellipse cx="52" cy="252.8" rx="18" ry="3.2"/><ellipse cx="169" cy="252.8" rx="18" ry="3.2"/>
</g>
<g class="bc-junior">
<g transform="scale(.876) translate(-110.5 -254)">
<path fill="#ead6e8" d="M39 198L43 227C46 253 175 253 178 227L182 198Z"/>
<path fill="url(#${prefix}resultplumTea)" d="M46 199L50 225C51 244 170 244 171 225L175 199Z"/>
<image class="bc-body" clip-path="url(#${prefix}resultplumPlate)" x="12" y="9" width="197" height="246" preserveAspectRatio="none" href="assets/bc.88b1a45460570d7563.webp"/>
<path d="M38.5 197L42.5 226C45 253 176 253 178.5 226L182.5 197" fill="none" stroke="#381329" stroke-width="4.8" stroke-linecap="round"/>
<path d="M46 201L48 219" stroke="#f6e6f7" stroke-width="3" opacity=".63" fill="none" stroke-linecap="round"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
 <path fill="url(#${prefix}resulttaroSleeveTea)" d="M49 167Q62 163 79 172L88 196Q74 203 54 207L45 191Z"/>
 <path fill="url(#${prefix}resulttaroSleeveSide)" d="M138 171Q154 163 175 173L175 202L165 207L138 202Z"/>
</g>
<g data-part="resulthug" stroke-linejoin="round" stroke-linecap="round" stroke="#3a162c" stroke-width="3.6">
 <path data-part="resultcontact" stroke="none" fill="#6c4170" opacity=".28"/>
 <g data-part="resultbean" transform="translate(110 196) rotate(-6) scale(.965) translate(-110 -192)">
  <circle cx="85" cy="171" r="10.2" fill="#a36456"/>
<circle cx="134" cy="171" r="10.2" fill="#a36456"/>
  <circle cx="85" cy="171" r="5.3" fill="#f1aa96" stroke="none"/>
<circle cx="134" cy="171" r="5.3" fill="#f1aa96" stroke="none"/>
  <path d="M78 191C78 174 91 164.5 109 164.5S141 174 141 191C141 208 128 218 109 218S78 207 78 191Z" fill="url(#${prefix}resulttruffle)"/>
  <path d="M115 168Q121 175 118 181M117 173l5-2M117 177l5-1" stroke="#66373b" stroke-width="1.5" fill="none"/>
  <path d="M90 176q2-4 9-5" stroke="#f9d9ad" stroke-width="3.2" opacity=".85"/>
  <ellipse cx="109.5" cy="198.8" rx="11.9" ry="9.4" fill="#ffe2b7" stroke="none"/>
  <path d="M91 187q4.5 6 9 0m19 0q4.5 6 9 0" fill="none" stroke-width="3.6"/>
  <path d="M106 195.5q3-1.5 7 0l-3.5 3Z" fill="#3b142e" stroke-width="2.1"/>
  <path d="M109.5 198v2q-2 4-4 1m4-1q1.5 4 4.5 1" fill="none" stroke-width="1.6"/>
  <path d="M90 195h4m31 0h4" stroke="#ffa397" stroke-width="4.2"/>
 </g>
 <g data-part="resultsqueezeLeft" stroke-width="4.2">
  <path class="bc-paw" fill="url(#${prefix}resulttaroSleeve)"/>
  <path class="bc-shadePaw" fill="#b78dbf" stroke="none" opacity=".45"/>
  <path class="bc-pawLight" stroke="#fff3ff" stroke-width="3.2" opacity=".9" fill="none"/>
 </g>
 <g data-part="resultsqueezeRight" stroke-width="4.2" transform="translate(220 0) scale(-1 1)">
  <path class="bc-paw" fill="url(#${prefix}resulttaroSleeve)"/>
  <path class="bc-shadePaw" fill="#b78dbf" stroke="none" opacity=".45"/>
  <path class="bc-pawLight" stroke="#fff3ff" stroke-width="3.2" opacity=".9" fill="none"/>
 </g>
</g>
<image class="bc-eyeL" x="65" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRrACAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggSAIAADANAJ0BKhsAGwA+FQiDQSEFAVUEAFEoAnTKEdF+AJMA6VPygLtZ+Ycnr2zZgvpNz5f415YF6yflHqSmoi/zvopZ0nk3/X+4B/FP6H/bPy64zD9FA89F/9l9+uVFq0OtuARY/RBJSnvqU5kk06nf8G4GAAD+8NmJH3EG8FKbXX+aU+h//YhgiqumaU6WLz+lZxM11kfsqVt4WwW83yn5OgY/YcXfYu9P5n4d2Ew26nL82378d+BsY6NKpNurJO1FriLGJ+85xeYpf9OPieJAQlDXG3xk5KBPg7smZ7zGyhc3R7eKXzQ/4h6icOOSODLFru5Tf8CrGV6x9h7InUyDBRCvD/AwZCq3y98Qyr4Pz9Gq//G8gyb/0f9OwyqsRvGKx+XdeN39a57nosKb80k9sO35L6UyZc3CxMQBeb+z4CZv9TfmrFANEFxmSSCruTTUFDaaf6msQl5T7NI6sv4WjJmr3S7U6ZbFgDrVLXJn8kI04h8CsCjxBL5ISbVgkhfdhAZz8Gxd0l/Nmqu/o56OCon9J+J2DUWCirlh2zVNW2p6LnZ45AjlBuaPqBZs1NWX7y0H7Jm/Q8TP96EAJbK0hseFOUYUM2tkbtzzdsg8eDB9daPQ9fv/5lAy9Mch/hr/1ylyv9fjOBgH0eXKDH/mov5zO6YDOIcAArVlXfDbHT/APKeY+/4G1TQmg8b2siezXnHZ0n//YeNNtPmv5eV08FQ6vfvRlJpoePyGMR7y8R6dEJic/B3V+j6ja4NaTptZP/ZyBqoHAAAA"/>
<image class="bc-eyeR" x="130" y="131" width="27" height="27" preserveAspectRatio="none" href="data:image/webp;base64,UklGRtQCAABXRUJQVlA4WAoAAAAQAAAAGgAAGgAAQUxQSEEAAAABDzD/ERGCVSTJToYs40l50p41pCCBz8yQQUJE/4MlAxtaA52R3sSgLJpdmxaX2vzftLgWza5B6U10RloD2MCSAQBWUDggbAIAALAMAJ0BKhsAGwA+FQiDQSEFAVUEAFEoAnTKEcDeS8PTu4EAN5M8kC5q1z3+G/C+cedFV8gDwBorf9vy8fm//W+4F/Ev51/dfy8/vfIS/qAHmxl1uaC0tymqcGyH2yF7c6QcBRHxpPNuYUJSDZkAAP72iuj+mBfvB4u2cbCPnu//4mSVeHFP+bfbVPXIMcWTcwO3iHa+Id0fze7Z8q+u9/6dIuf27drzNceV7HP3/13ubZtdcEb6uNRN9lmhZn9uOke2La+P7/TkD4ebyRi/nh/09Wne7eH1phAU1hqazCtcX5Ri/1fM3Yme1QgFJ1NhNHzPdyN/ClCE3Ci3jpzqYni7twX/gYMl1ovy2fvwxYPwA/+N5ButOSAv+FEySbRprPa+1KhA3nuIZFzqQ2PZM8RjFsqBBGxHXNTOjhCbf+5/X4iVF/1Z58Ba9/7/+GM0zmaMvXn8kDoOC5xstn2n55QRGI1dAU3XP7xlmr3v9c4GX3zxsqqMpD+TGYxs3iYsrVbjhCn1NTMNka17218khbfzPLTBYy/RmzxRboE7z/T3lM/656dcA3yLY+ihXqaGHn46EESmg1KCgM7n+tt/7YOFzqUXr/q/+3v/9oKtx8t4Sts7esPZX35OqHX2+GvWJ1QyqN08S/2av9MkPFiWY92O5df+ZZY0eDm1UsvwXa39bfvSR/sPek/Lb2QqnfphmcCy79JGXH1/zmPIGgLrggk9OdQ4Uu191L/Sn7RrkP7hDEkMQnpKXStVcH6/3+d29psbv3jEk/V0XdzFP+d7GSuPhP42YmrDylHDWv5iwt/0ybn8TaBpAWf5AlAA"/>
<path class="bc-lids" fill="none" stroke="#3c1632" stroke-linecap="round" stroke-width="4.25" opacity="0" d="M69 145q9 9 18 0m47 0q9 9 18 0"/>
</g>
</g>
<g data-part="resultsoles" transform="scale(.876) translate(-110.5 -254)" stroke-linecap="round" stroke-linejoin="round">
 <g data-part="resultbootL" transform="translate(0 0)">
  <path class="bc-instep" fill="url(#${prefix}resultplumFoot)"/>
  <path class="bc-soleTint" d="M37 233C38 240 47 249 54 247Q58 247 62 245Q57 245 55 240C50 231 43 226 37 233" fill="#b78dbf" opacity=".48"/>
  <path class="bc-toe" d="M61 228C56 216 42 213 36 223C27 236 41 252 51 252C59 252 64 248 74 243" fill="none" stroke="#381329" stroke-width="4.6"/>
  <path class="bc-toeLight" d="M41 226q3-5 9-4" fill="none" stroke="#fff3ff" stroke-width="3.3" opacity=".82"/>
 </g>
 <g data-part="resultbootR" transform="translate(221 0) scale(-1 1)">
  <path class="bc-instep" fill="url(#${prefix}resultplumFoot)"/>
  <path class="bc-soleTint" d="M37 233C38 240 47 249 54 247Q58 247 62 245Q57 245 55 240C50 231 43 226 37 233" fill="#b78dbf" opacity=".48"/>
  <path class="bc-toe" d="M61 228C56 216 42 213 36 223C27 236 41 252 51 252C59 252 64 248 74 243" fill="none" stroke="#381329" stroke-width="4.6"/>
  <path class="bc-toeLight" d="M41 226q3-5 9-4" fill="none" stroke="#fff3ff" stroke-width="3.3" opacity=".82"/>
 </g>
</g>
</g>
</svg>
</div>
</template><div class="bc-valance" aria-hidden="true">
</div>
<button type="button" class="bc-pause">
</button>`;
  function mount(host) {
    mounts.get(host)?.destroy();
    const scene = document.createElement('div');
    scene.className = 'bc-stage';
    scene.innerHTML = artwork(`berry-cafe-${++serial}-`);
    host.replaceChildren(scene);
    const $ = (q) => scene.querySelector(q),
      part = (id) => $(`[data-part="${id}"]`);
    const stage = {
      p: part('parent'),
      eyes: part('peepers'),
      brow: part('brows'),
      face: part('features'),
      smile: $('.bc-smile'),
      happy: part('happyEyes'),
      laugh: part('laugh'),
      pen: part('fountain'),
      twins: ['matcha', 'taro'].map((id) => {
        const base = part(id),
          find = (c) => base.querySelector('.bc-' + c);
        return {
          base,
          shade: find('shade'),
          child: find('junior'),
          lids: find('lids'),
          grip: part('grip'),
          arm: part('dustArm'),
          fold: part('dustFold'),
          free: part('restPaw'),
          tip: part('softTip'),
          stick: part('duster'),
          shadow: part('dustShadow'),
          cuddle: id === 'taro' ? bindCuddle(base) : null,
          seat: id === 'taro' ? seat(base) : null,
          eye: [find('eyeL'), find('eyeR')],
        };
      }),
    };
    const media = matchMedia('(prefers-reduced-motion:reduce),(forced-colors:active)');
    let motionOff = media.matches;
    const anims = [],
      btn = $('.bc-pause');
    let paused = false,
      done = false,
      closed = false,
      covered = false,
      visible = false,
      elapsed = 0,
      lastTick = null,
      frameId = 0,
      inkPose = null,
      spinQueued = false,
      inkCount = 0,
      respondedAt = -1e6,
      addBeat = false,
      gleam;
    const sat = (x) => Math.max(0, Math.min(1, x)),
      ease = (x) => ((x = sat(x)), x * x * (3 - 2 * x)),
      pulse = (x, a, b, s = 0.22) => ease((x - a) / s) * ease((b - x) / s),
      sin = Math.sin,
      pi = Math.PI;
    // CSSOM normalizes transforms: compare to our last input, not its serialized output.
    const transforms = new WeakMap();
    const move = (el, x, y, angle = 0, w = 1, h = w) => {
      let v = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${angle.toFixed(2)}deg) scale(${w.toFixed(4)},${h.toFixed(4)})`;
      if (transforms.get(el) === v) return;
      transforms.set(el, v);
      el.style.transform = v;
    };
    function blink(t, beats) {
      let v = 1;
      for (let i of beats) v = Math.min(v, 1 - 0.943 * pulse(t, i, i + 0.192, 0.083));
      return v;
    }
    function dustPaw(c,x,y) {
      // Keep the shoulder on the cup. Flex the wrist around the brush pivot.
      const angle=Math.atan2(184-y,52-x)*.66, u=Math.cos(angle), v=Math.sin(angle);
      const pt=(i,j)=>`${x+i*u-j*v} ${y+i*v+j*u}`;
      c.grip.setAttribute('transform',`translate(${x} ${y})`);
      c.arm.setAttribute('d',`M51 175C39 178 ${pt(21,-7)} ${pt(15,-11)}
        Q${pt(12,-14)} ${pt(8,-13)}
        C${pt(-2,-21)} ${pt(-17,-15)} ${pt(-16,-1)}
        C${pt(-17,11)} ${pt(-6,18)} ${pt(7,15)}
        C${pt(18,12)} 39 206 52 196`);
      c.fold.setAttribute('transform',`translate(${x} ${y}) rotate(${angle*180/pi})`);
      c.free.setAttribute('transform',`rotate(${(y-180)*.15} 183 176)`);
    }
    function rounds(c, t, sway) {
      if (!c.shoes) {
        c.shine = part('cleanShine');
        const pick = part;
        c.shoes = [pick('shoeL'), pick('shoeR')];
        c.legs = [pick('legL'), pick('legR')];
        c.pads = [pick('padL'),pick('padR')];
        c.highlights = [pick('shineL'),pick('shineR')];
        c.contacts = [pick('contactL'),pick('contactR')];
        c.toes = pick('toes');
        c.lift = pick('lift');
        c.last = false;
      }
      if (t > 8.35 && c.last) {
        const calm = 0.06 + 0.94 * blink(t, [9.97, 15.8, 21.13, 28.49, 34.18]);
        if (calm !== c.blink) {
          for (const eye of c.eye) move(eye, 0, 0, 0, 1, calm);
          c.blink = calm;
        }
        return;
      }
      c.last = t > 8.35;
      const att = (a, b) => ease((t - a) / (b - a)),
        rise = att(0.96, 1.62) - att(7.37, 8.06),
        squat = pulse(t, 0.69, 1.19, 0.24) + pulse(t, 7.77, 8.28, 0.24);
      // Follow the wood grain toward the register. Small turn, ledge, front counter & home.
      const way = [
        [0, 210, 778],
        [1.68, 210, 778],
        [2.94, 237, 733],
        [4.4, 237, 733],
        [5.89, 202, 772],
        [6.9, 202, 772],
        [7.43, 210, 778],
      ];
      const keys = (list, clock = t) => {
        const k = list.findIndex((r) => r[0] >= clock);
        if (k <= 0) return list[k === 0 ? 0 : list.length - 1].slice(1);
        const a = list[k - 1],
          b = list[k],
          h = ease((clock - a[0]) / (b[0] - a[0]));
        return a.slice(1).map((v, j) => v + (b[j + 1] - v) * h);
      };
      const [px, py] = keys(way),
        depth = (778 - py) / 45;
      // Place each foot on the counter in world space for its entire support phase.
      // Share the approach with the pen roll so a simultaneous tap keeps both silhouettes clear.
      c.approach = ease((px-210)/27);
      const scale = 1-.118*depth, unit = scale*.876;
      const stride = (a,b,n) => t<a || t>b ? null : [(t-a)/(b-a)*n,a,(b-a)/n,n],
        walk = stride(1.68,2.94,5) || stride(4.4,5.89,5) || stride(6.9,7.43,2),
        phase = walk ? walk[0] : 0,
        lead = walk?.[1]===4.4 ? -1 : 1,
        gait = lead*sin(pi*phase), step = gait*gait;
      const wipe = pulse(t, 2.75, 4.49, 0.36),
        finish = pulse(t, 5.71, 7.1, 0.38),
        lean =
          1.85 * (pulse(t, 1.62, 2.92, 0.29) - pulse(t, 4.4, 5.93, 0.34)) - 2.8 * wipe - 2 * finish;
      c.base.setAttribute('transform', `translate(${px} ${py}) scale(${1 - 0.118 * depth})`);
      move(c.shade, 0, 0, 0, 1 - 0.25 * rise, 0.94 - 0.19 * rise);
      const lift = 23*rise + 1.6*step - 2*squat, tuck = ease((rise-.01)/.88);
      move(c.lift,0,-lift,lean+sway+1.4*gait,1+.023*squat,1-.04*squat+.009*rise);
      const turn = ease(tuck/.42), extend = ease((tuck-.36)/.64);
      c.toes.style.display=tuck<.33?'':'none';
      for (let i=0;i<2;i++) {
        const f=i?1:-1;
        let fx=110.5+f*(59-24*tuck),fy=254,air=0;
        if(walk){
          const [k,a,dt,n]=walk, first=f===lead?0:1,
            beat=first+2*Math.floor((k-first)/2),
            u=sat((k-beat-.065)/.87), mix=ease(u),
            plant=(clock)=>{
              const [x,y]=keys(way,a+dt*Math.min(n,Math.max(0,clock)));
              return [x+f*35*.876*(1-.118*(778-y)/45),y];
            },
            start=plant(beat<=1?0:beat>=n?n:beat-.5),end=plant(beat<0?0:beat>=n-2?n:beat+1.5);
          air=Math.sin(pi*u)**2;
          fx=110.5+(start[0]+(end[0]-start[0])*mix-px)/unit;
          fy=254+(start[1]+(end[1]-start[1])*mix-py)/unit-air*(n===2?4:8);
        }
        // A tapered toe merges with the seated cup. Unfold the same contour behind the rim.
        const v=(a,b)=>a+(b-a)*tuck,
          curl=(a,b,c)=>a+(b-a)*turn+(c-b)*extend,
          root=(110.5+f*35-fx)*-f,
          ankle=Math.min(-26,215-lift-fy);
        c.shoes[i].setAttribute('transform',`translate(${fx} ${fy})`);
        c.legs[i].setAttribute('d',`M${curl(5,-11,root-13)} ${curl(-31,-25,ankle)}
          C${curl(-2,-15,root-13)} ${curl(-45,-25,ankle+9)} ${curl(-21,-19,-13)} ${curl(-44,-20,-26)} ${curl(-22,-20,-17)} ${curl(-27,-16,-20)}
          C-24 ${v(-14,-16)} ${v(-15,-23)} -2 ${v(-5,-7)} -2
          Q${v(3,21)} -2 ${curl(21,18,18)} ${curl(-12,-11,-13)}
          Q${curl(21,18,root+10)} ${curl(-12,-15,-22)} ${curl(21,13,root+13)} ${curl(-12,-19,ankle)}`);
        c.pads[i].setAttribute('d',`M${curl(-19,-16,-17)} ${curl(-26,-12,-10)} Q${v(-10,-4)} ${curl(-31,-14,-14)} ${v(2,12)} -9 Q${v(-13,-15)} ${v(1,-1)} ${curl(-19,-16,-17)} ${curl(-26,-12,-10)}`);
        c.highlights[i].setAttribute('d',`M${curl(-15,-11,-10)} ${curl(-29,-14,-14)}q3 -4 8 -4`);
        c.contacts[i].setAttribute('cx',fx+f*3);
        c.contacts[i].setAttribute('cy',fy+air*8-1);
        c.contacts[i].setAttribute('opacity',.30-.23*air);
        move(
          c.eye[i],
          (pulse(t, 1.3, 2.38, 0.27) - pulse(t, 2.45, 6.99, 0.37)) * 3,
          finish * 3 - wipe * 3,
          0,
          1,
          0.06 + 0.94 * blink(t % 37.4, [0.82, 4.22, 7.95]),
        );
      }
      // Soft tip has a slight delay relative to the wrist on each reversal.
      const [x, y, a, b] = keys([
        [0, 15, 180, -31, 0],
        [0.95, 15, 180, -31, 0],
        [1.55, 13, 169, -15, 4],
        [2.57, 13, 173, -19, -2],
        [2.95, 5, 147, -20, 6],
        [3.37, 1, 162, -56, 8],
        [3.7, 4, 147, -24, -6],
        [4.07, 2, 161, -58, 5],
        [4.48, 9, 178, -18, -7],
        [5.58, 11, 179, -19, 0],
        [5.99, 15, 204, -131, 5],
        [6.35, 24, 191, -138, -6],
        [6.66, 13, 207, -129, 5],
        [7.06, 13, 173, -27, -7],
        [7.48, 14, 170, -18, 0],
        [8.12, 15, 180, -31, 0],
      ]);
      const touch = pulse(t, 5.9, 6.86, 0.16),
        reach = 1 - 0.085 * touch;
      dustPaw(c,x,y+step*2);
      c.stick.setAttribute('transform', `rotate(${a + 3 * gait})`);
      c.tip.setAttribute('transform', `rotate(${b}) scale(${1 + 0.08 * touch} ${reach})`);
      c.shadow.setAttribute(
        'transform',
        `translate(${x + 42 * sin((a * pi) / 180) + 55 * reach * sin(((a + b) * pi) / 180)} ${253 + lift})`,
      );
      c.shadow.style.opacity = touch * 0.28;
      const gleam = pulse(t, 4.09, 4.97, 0.34) + pulse(t, 6.82, 7.6, 0.29),
        [xx, yy] = t < 5 ? [118, 543] : [77, 761];
      c.shine.style.opacity = gleam;
      c.shine.setAttribute(
        'transform',
        `translate(${xx} ${yy - gleam * 9}) scale(${0.41 + gleam * 0.56})`,
      );
    }
    const palmShadow = part('pawShade'), sleeve = part('sleeve'),
      cuff = part('shadowLine'), edge = part('armEdge'),
      grip = part('scribe'),
      faceArt = part('smug'),
      glance = part('glance'),
      arches = part('arches'),
      mark = part('scribble'),
      tail = $('.bc-scribble2'),
      sparkle = $('.bc-gleam');
    let penResting = false;
    // Only this rig owns the pen pivot, including while Matcha is moving.
    function hold(x, y, angle, r, roll, tilt) {
      penResting = false;
      // Keep the upper arm tangent to the cup even when the pen is horizontal.
      const reach = x-413, up = sat((694-y)/24), heel = y+34-5*up,
        elbow = 338+up*4, arc = 363+reach*.27,
        contour = `M360 634 C${elbow-4} ${671-up*13} ${elbow} ${heel-5} ${x-27} ${heel}
          C${x-7} ${heel+2} ${x+6} ${y+22} ${x+8} ${y+4}
          Q${x+8} ${y-11} ${x-7} ${y-12}
          C${x-25+up*15} ${y-13} ${389+reach*.16+up*7} ${682-up*19} ${377+up*19} ${666-up*2}`;
      sleeve.setAttribute('d',contour+` Q373 656 365 637 L360 634Z`);
      edge.setAttribute('d',contour);
      cuff.setAttribute('d',`M${345+up*4} ${679-up*15} Q${arc-12} ${heel-12} ${x-15} ${heel-9}
        Q${arc-16} ${heel+6} ${345+up*4} ${679-up*15}`);
      palmShadow.setAttribute('cx',393+reach*.56);
      palmShadow.setAttribute('cy',735+Math.max(0,y-695)*.78);
      palmShadow.setAttribute('opacity', .76-.61*up);
      grip.style.transform = `translate(${x}px,${y}px)`;
      const rad = (angle * pi) / 180,
        side = sin(rad),
        depth = Math.cos(rad) * (1 - 0.43 * roll);
      const bearing = (Math.atan2(side, depth) * 180) / pi,
        length = Math.hypot(side, depth);
      stage.pen.setAttribute(
        'transform',
        `rotate(${bearing}) scale(${1 - 0.1 * roll} ${length}) translate(0 ${r})`,
      );
      fx.fingers.setAttribute('transform', `rotate(${tilt*.65}) translate(${-roll} ${roll})`);
      fx.twirl.setAttribute('transform', `scale(.96 .54) rotate(${angle * 0.65})`);
      fx.twirl.style.opacity = 0.57 * roll;
    }
    let spinAt = -99,
      hugAt = -99,
      workAt = -99,
      job = 0,
      next = 0,
      autoAt = 0.65,
      index = 0,
      target = [0, 0],
      gaze = [0, 0],
      queue = -1;
    const fx = Object.fromEntries(
      ['twirl', 'fingers', 'serious', 'heart', 'crumbs', 'suds', 'pop'].map((k) => [k, part(k)]),
    );
    function clearBeats() {
      spinAt = hugAt = workAt = -99;
      job = next = index = 0;
      queue = -1;
      autoAt = 0.65;
      target = [0, 0];
      gaze = [0, 0];
    }
    function point(x, y) {
      target = [x, y];
    }
    function fire(key, manual = true) {
      if (!active() || done) return;
      if (manual) autoAt = elapsed + 13;
      if (key === 'spin') {
        if (elapsed - spinAt < 2.34) return;
        if (inkPose) {
          if (manual) spinQueued = true;
          return;
        }
        stopPen();
        spinAt = elapsed;
        respondedAt = -99;
      }
      if (key === 'hug' && elapsed - hugAt >= 2.55) hugAt = elapsed;

      if (key === 'work' || typeof key === 'number') {
        const portrait = fx.serious.querySelector('[data-work-src]');
        if (portrait) {
          portrait.setAttribute('href', portrait.dataset.workSrc);
          portrait.removeAttribute('data-work-src');
        }
        let want = key === 'work' ? next : key;
        next = (want + 1) % 3;
        if (elapsed - workAt < (job ? 4.55 : 8.35)) {
          queue = want;
          return;
        }
        workAt = elapsed;
        job = want;
        stage.twins[0].last = false;
      }
    }
    function jobTime(t) {
      if (t >= autoAt && active()) {
        const cue = ['spin', 0, 'hug', 1, 'spin', 2, 'hug'][index];
        fire(cue, false);
        autoAt = t + [3, 8.65, 3.2, 5, 1.9, 5.25, 18][index];
        index = (index + 1) % 7;
      }
      let v = t - workAt;
      if (queue >= 0 && v > (job ? 4.55 : 8.35)) {
        let k = queue;
        queue = -1;
        fire(k, false);
        v = 0;
      }
      if (v >= (job ? 4.55 : 8.35)) return 8.5 + (t % 26);
      if (!job) return v;
      return v < 1.6 ? v : v < 3.05 ? 1.61 : 7.37 + (v - 3.05) * 0.85;
    }
    function seat(base) {
      const soles=[...base.querySelectorAll('.bc-toe')].map(el=>el.parentNode.children);
      let last='';
      return (lean,scale=1,rise=0)=>{
        const pose=`${lean}/${scale}/${rise}`;
        if(last===pose) return;
        last=pose;
        const a=Number(lean.toFixed(2))*pi/180, cos=Math.cos(a), dy=(243.326-254)*Number(scale.toFixed(4));
        // Follow the rim at t=.31 and .69. Only the inner ankle moves, not the toe.
        for(let i=0;i<2;i++) {
          const turn=(i?-1:1)*sin(a),
            x=110.5-36.285*cos-dy*turn,
            y=254+Number(rise.toFixed(2))/.876-36.285*turn+dy*cos;
          const [fill,tint,toe,shine]=soles[i], press=Math.max(0,-turn)*26+Math.min(1,Math.abs(turn)*12)*1.55;
          const contour=`M61 ${228+press*.66}C56 ${216+press} 42 ${213+press} 36 ${223+press*.75}C27 ${236+press*.3} 41 252 51 252C59 252 64 ${Math.min(249,y+5)} ${x} ${y}`;
          toe.setAttribute('d',contour);
          fill.setAttribute('d',contour+`C${x-1} ${y-9} 68 ${225+press*.66} 61 ${228+press*.66}Z`);
          tint.setAttribute('transform',`translate(0 ${press*.42})`);
          shine.setAttribute('transform',`translate(0 ${press*.85})`);
        }
      };
    }
    function bindCuddle(root, prefix='') {
      const pick = name => root.querySelector(`[data-part="${prefix}${name}"]`);
      const bear=pick('bean'), shade=pick('contact');
      const arms=['Left','Right'].map(name=>pick('squeeze'+name).children);
      let last;
      return (nap, squeeze=0, rock=0)=>{
        const nest=nap*(1-squeeze), lift=3.6*nest+5.8*squeeze;
        const pose=`${nest}/${squeeze}/${rock}`;
        if(pose===last) return;
        last=pose;
        const x=110-2*nest+1.2*squeeze, y=197-lift+.7*rock,
          twist=-5-2*nest+4*rock, a=twist*pi/180, k=.944;
        bear.setAttribute('transform',`translate(${x} ${y}) rotate(${twist}) scale(${k}) translate(-109.5 -192)`);
        shade.setAttribute('d',`M41 193Q${x} ${y+62} 179 193C174 218 153 ${y+22} ${x} ${y+31}Q47 218 41 193`);
        for(let i=0;i<2;i++) {
          const side=i?1:-1, [paw,under,gloss]=arms[i];
          // Draw in a reflected local frame; the top arm cradles, the other supports.
          const dx=side*(31-2*squeeze-1.2*nest), dy=i?12.4:13.6,
            palm=x+k*(dx*Math.cos(a)-dy*sin(a)),
            py=y+k*(dy*Math.cos(a)+dx*sin(a)),
            px=i?220-palm:palm, bend=198-lift*.58+(i?-1:1)*rock;
          const path=`M35 176C24 191 35 ${bend+7} 53 ${bend+12}
            C67 ${bend+17} ${px+10} ${py+19} ${px+13} ${py+3}
            C${px+15} ${py-8} ${px+6} ${py-15} ${px-6} ${py-12}
            Q55 ${bend-6} 50 183`;
          paw.setAttribute('d',path);
          under.setAttribute('d',`M34 188Q37 ${bend+3} 54 ${bend+9}C67 ${bend+14} ${px+8} ${py+15} ${px+10} ${py+2}C${px+1} ${py+8} ${px-9} ${py-1} 60 ${bend+3}Q40 ${bend-2} 34 188`);
          gloss.setAttribute('d',`M${px-7} ${py-5}q6-3 12 0`);
        }
      };
    }
    function act(t, tired, sleepy, blinkScale) {
      const [m, c] = stage.twins,
        v = t - workAt,
        spinning = t - spinAt,
        cuddling = t - hugAt;
      for (let i = 0; i < 2; i++) gaze[i] += (target[i] - gaze[i]) * 0.14;
      const [xx, yy] = gaze,
        work = pulse(v, 0.42, job ? 3.93 : 7.85, 0.28);
      fx.serious.style.opacity = work;
      const chore = job ? pulse(v, 0.92, 3.62, 0.55) : 0;
      if (chore) {
        const swipe = sin((v - 1.58) * pi * 2.65),
          tilt = job === 1 ? -132 + swipe * 14 : -19 + sin((v - 1.6) * pi * 2.05) * 14;
        const a = -18 + (tilt + 18) * chore;
        m.stick.setAttribute('transform', `rotate(${a})`);
        m.tip.setAttribute('transform', `rotate(${swipe * 6 * chore})`);
        dustPaw(m,14,171 + (job === 1 ? 31 : -28)*chore);

        for (const eye of m.eye) move(eye, -3, job === 1 ? 3 : -3, 0, 1, 0.88);
        m.shine.style.opacity = pulse(v, 2.97, 3.64, 0.28);
        m.shine.setAttribute('transform', job === 1 ? 'translate(95 750)' : 'translate(92 558)');
      }
      if (!work && v > 4.6) {
        for (const eye of m.eye) eye.style.translate = `${xx * 3}px ${yy * 2}px`;
      } else for (const eye of m.eye) eye.style.translate = 'none';
      const crumbs = job === 1 ? pulse(v, 0.05, 3, 0.26) : 0;
      fx.crumbs.style.opacity = crumbs;
      if (crumbs) Array.from(fx.crumbs.children).forEach((e, i) => {
        const k = ease((v - 1.65 - 0.24 * i) / 0.52);
        e.setAttribute(
          'transform',
          `translate(${-145 * k} ${-23 * sin(pi * k) + k * 5}) rotate(${-120 * k} 95 760)`,
        );
      });
      const bubble = job === 2 ? pulse(v, 0.12, 2.33, 0.18) : 0;
      fx.suds.style.opacity = bubble;
      if (bubble) fx.suds.setAttribute(
        'transform',
        `translate(${90 + sin(v * 3) * 15} ${680 - 132 * ease(v / 2.24)}) scale(${0.6 + 0.4 * bubble})`,
      );
      const pop = job === 2 ? pulse(v, 2.21, 2.78, 0.17) : 0;
      fx.pop.style.opacity = pop;
      if (pop) fx.pop.setAttribute('transform', `translate(96 548) scale(${0.5 + ease((v - 2.2) / 0.55)})`);
      const a = spinning,
        lift = pulse(a, 0, 2.29, 0.46),
        flip = sat((a - 0.32) / 1.56);
      const turn = flip - (Math.sin(2 * pi * flip) * 0.3) / (2 * pi),
        roll = pulse(a, 0.1, 2.15, 0.39),
        catchBeat = pulse(a, 1.78, 2.22, 0.18);
      const resting = -37,
        angular = resting + 720 * turn - 11 * pulse(a, 0, 0.63, 0.29) + 6 * catchBeat;
      const pivot = 61 + 38 * pulse(a, 0.06, 2.14, 0.47),
        travel = sin(4 * pi * turn) * roll;
      const atRest = !lift && !catchBeat && !roll;
      if (!inkPose && !(atRest && penResting)) {
        const x = 450 + 61 * sin((resting * pi) / 180) - lift * 11 + travel * 5 + 29 * lift * m.approach;
        const y =
          752 -
          61 * Math.cos((resting * pi) / 180) -
          33 * lift +
          catchBeat * 5 +
          3 * roll * Math.cos(4 * pi * turn);
        hold(x, y, angular, pivot, roll, -4 * lift - 10 * travel + catchBeat * 10);
        penResting = atRest;
      }
      const boast = pulse(a, 0.32, 1.88, 0.12),
        squint = pulse(a, 1.77, 2.04, 0.12),
        writeLook = pulse(t - respondedAt, 0, 0.94, 0.16);
      const wink = blink(t % 26.3, [5.37, 11.1, 17.83, 23.1]);
      faceArt.style.opacity = boast;
      stage.smile.style.opacity = stage.brow.style.opacity = 1 - boast;
      for (const layer of [stage.eyes, stage.happy])
        layer.style.opacity = Number(layer.style.opacity) * (1 - boast);
      stage.face.style.translate = `${xx * 4}px ${yy * 3}px`;
      stage.eyes.style.translate = `${xx * 7}px ${yy * 5}px`;
      faceArt.setAttribute(
        'transform',
        `translate(${xx * 6 - 4 * lift} ${yy * 4 - 3 * boast + 4 * writeLook}) rotate(${-3.4 * boast + catchBeat * 2} 512 552) translate(512 552) scale(.74) translate(-512 -552)`,
      );
      move(arches, 0, 4 * boast - 6 * catchBeat, 0, 1, 1 + 0.18 * boast);
      move(
        glance,
        xx * 3 - 2 * lift,
        yy * 2 + lift * 4,
        0,
        1,
        0.075 + 0.925 * wink * (1 - 0.11 * boast - 0.22 * squint),
      );
      const squeeze = pulse(cuddling, 0.05, 2.5, 0.48),
        bob = sin(cuddling * 6) * squeeze;
      const snuggle = pulse(t%37.4,8.2,14.19,1.06) + pulse(t%37.4,30.93,35.77,1.05);
      c.cuddle(snuggle,squeeze,bob);
      const lean=7*squeeze+2*bob-4.6*tired*(1-squeeze),
        squash=1-.025*squeeze-.033*tired*(1-squeeze), rise=-2*squeeze;
      move(c.child,0,rise,lean,1,squash);
      c.seat(lean,squash,rise);
      if (squeeze) {
        const lid = Math.max(squeeze, sleepy);
        c.lids.style.opacity = ease((lid-.51)/.34);
        for (const eye of c.eye) {
          move(eye,0,tired,0,1,Math.max(.075,blinkScale*(1-lid)));
          eye.style.opacity=1-ease((lid-.33)/.35);
        }
      }
      for (const eye of c.eye) eye.style.translate = `${xx * 3}px ${yy * 2}px`;
      const heart = pulse(cuddling, 0.45, 2.55, 0.36);
      fx.heart.style.opacity = heart;
      if (heart) fx.heart.setAttribute(
        'transform',
        `translate(${894 + 6 * bob} ${557 - 63 * ease((cuddling - 0.45) / 2)}) rotate(${8 * bob}) scale(${heart})`,
      );
    }
    function familyPose(t) {
      const { p, eyes, brow, face, smile, happy, laugh, twins } = stage;
      const u = t % 37.4,
        since = t - respondedAt,
        focus = pulse(since, 0, addBeat ? 1.15 : 0.85, 0.27);
      // A quiet look toward Matcha. The pen takes priority over idle motion.
      const look =
        (pulse(u, 1.6, 4.25, 0.71) * -1 + pulse(u, 12.98, 15.48, 0.58) - pulse(u, 29.1, 30.8, 0.52)) *
        (1 - focus);
      const content = pulse(u, 13.66, 14.69, 0.25) * (1 - focus),
        rest = pulse(u, 5.8, 10.6, 2.4) + pulse(u, 19, 23.5, 2.18) + pulse(u, 31.4, 36.4, 2.5);
      move(p, 0, 0, 0.7 * look, 1 - 0.002 * rest, 1 + 0.0065 * rest - 0.017 * focus);
      move(face, 4.8 * look, focus * 8, 0);
      move(brow, 0, focus * 3.4 - 2 * Math.abs(look) - 3 * content);
      const b = 0.085 + 0.915 * blink(t % 26.3, [0.97, 6.46, 11.1, 17.83, 23.1]);
      move(eyes, look * 2, focus * 2, 0, 1, b);
      eyes.style.opacity = 1 - content;
      happy.style.opacity = content;
      move(smile, 0, focus * 1.5, 0, 1 + content * 0.22, 1 + content * 0.24);
      laugh.style.opacity = 0;
      // Feet stay planted. Only one sibling has a big gesture at a time.
      const clock = jobTime(t), choreTime = t-workAt;
      rounds(twins[0],clock,job ? (-3 + 2*sin((choreTime-1.58)*pi*2.65))*pulse(choreTime,1.14,3.56,.45) : 0);
      const tired = pulse(u, 8.1, 14.4, 1.18) + pulse(u, 30.82, 35.85, 1.18);
      const sleepy = pulse(u, 8.48, 13.8, 0.6) + pulse(u, 31.21, 35.43, 0.66);
      const c = twins[1];
      const closing = sleepy;
      const blinkY = 0.06 + 0.94 * blink(t % 37.4, [4.98, 7.47, 18.61, 25.97, 29.36]);
      for (let j = 0; j < 2; j++) {
        const eye = c.eye[j];
        move(eye, 0, tired, 0, 1, Math.max(0.075, blinkY * (1 - closing)));
        eye.style.opacity = 1 - closing;
      }
      c.lids.style.opacity = closing;
      act(t, tired, sleepy, blinkY);
    }
    function writeInk(adding) {
      const len = mark.getTotalLength(),
        dur = adding ? 830 : 510;
      mark.style.strokeDasharray = `${len}`;
      mark.style.strokeDashoffset = adding ? len : 0;
      tail.style.opacity = adding ? '0' : '1';
      function pose(x, y, angle) {
        const rad = ((-37 + angle) * pi) / 180;
        hold(x + 61 * sin(rad), y - 61 * Math.cos(rad), -37 + angle, 61, 0, 0);
      }
      function draw() {
        let u = Math.max(0, Math.min(1, ((elapsed - respondedAt) * 1000) / dur)),
          phase = Math.max(0, Math.min(1, (u - 0.12) / 0.64)),
          s = adding ? phase : 1 - phase;
        const p = mark.getPointAtLength(len * s);
        let lift = u < 0.12 ? 1 - u / 0.12 : u > 0.76 ? (u - 0.76) / 0.24 : 0;
        const back = lift * lift * (3 - 2 * lift);
        pose(
          p.x + (450 - p.x) * back,
          p.y + (752 - p.y) * back - Math.sin(Math.PI * lift) * 9,
          Math.sin(s * 29) * 4.5 * (1 - lift) - s * 9 * (1 - back),
        );
        mark.style.strokeDashoffset = len * (1 - s);
        tail.style.opacity = adding ? Math.min(1, Math.max(0, (u - 0.63) * 7)) : Math.max(0, 1 - u * 6);
        if (u >= 1) {
          inkPose = null;
          pose(450, 752, 0);
          if (!adding) {
            mark.style.strokeDashoffset = '0';
            mark.style.opacity = inkCount ? '1' : '0';
            tail.style.opacity = mark.style.opacity;
          }
          if (spinQueued) fire('spin');
        }
      }
      respondedAt = elapsed;
      inkPose = draw;
      draw();
      addBeat = adding;
    }
    function playNap() {
      const s = $('.bc-nap'),
        at = 450;
      const fx = (e, frames, duration, delay) =>
        anims.push(
          e.animate(frames, {
            duration,
            delay,
            easing: 'cubic-bezier(.24,.75,.29,1)',
            fill: 'backwards',
          }),
        );

      fx(s.querySelector('.bc-present'), [
        {transform:'rotate(-5deg) scale(.88)'},
        {transform:'rotate(4deg)',offset:.75},
        {transform:'none'}
      ],700,at);
      // Smile through the handoff. Squint briefly as the receipt comes up.
      const pleased = [{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .82 }, { opacity: 0 }];
      fx(s.querySelector('[data-part=resultpeepers]'), pleased.map(f => ({ ...f, opacity: 1 - f.opacity })), 700, at + 75);
      fx(s.querySelector('[data-part=resulthappyEyes]'), pleased, 700, at + 75);
      const part = (q, f, d, l, e = 'ease-in-out') =>
        anims.push(s.querySelector(q).animate(f, { duration: d, delay: l, easing: e, fill: 'both' }));
      part(
        '.bc-babyEyes',
        [
          { opacity: 1, transform: 'scaleY(1)' },
          { opacity: 0.86, transform: 'scaleY(.34)', offset: 0.24 },
          { opacity: 1, transform: 'scaleY(.8)', offset: 0.5 },
          { opacity: 0, transform: 'scaleY(.055)' },
        ],
        820,
        400,
      );
      part('.bc-sleepyLids', [{ opacity: 0 }, { opacity: 1 }], 145, 1050);
      part(
        '.bc-inhand',
        [
          { transform: 'rotate(-31deg)' },
          { transform: 'rotate(-64deg)', offset: 0.57 },
          { transform: 'rotate(-104deg)' },
        ],
        740,
        530,
      );
      part(
        '.bc-readybaby',
        [
          { opacity: 1, transform: 'none' },
          { opacity: 1, transform: 'translate(0,7px) rotate(-5deg) scale(1.01,.94)', offset: 0.26 },
          { opacity: 1, transform: 'translate(0,4px) rotate(-2deg) scale(1,.98)', offset: 0.47 },
          { opacity: 1, transform: 'translate(-3px,8px) rotate(-12deg) scale(1,.95)', offset: 0.72 },
          { opacity: 1, transform: 'translate(-8px,13px) rotate(-36deg) scale(.95,1.04)', offset: 0.9 },
          {
            opacity: 1,
            transform: 'translate(-10px,19px) rotate(-51deg) scale(.93,1.12)',
            offset: 0.989,
          },
          { opacity: 0, transform: 'translate(-10px,19px) rotate(-53deg) scale(.92,1.14)' },
        ],
        1190,
        535,
        'linear',
      );
      part('.bc-inhand', [{ opacity: 1 }, { opacity: 0 }], 48, 1230);
      part(
        '.bc-dropped',
        [
          { opacity: 0, transform: 'translate(-200px,-48px) scale(1.04) rotate(-19deg)' },
          { opacity: 1, transform: 'translate(-199px,-47px) scale(1.04) rotate(-19deg)', offset: 0.04 },
          { opacity: 1, transform: 'translate(-151px,-5px) rotate(-1deg)', offset: 0.39 },
          { opacity: 1, transform: 'translate(-82px,-13px) rotate(1deg)', offset: 0.55 },
          { opacity: 1, transform: 'none' },
        ],
        965,
        1225,
        'cubic-bezier(.32,.02,.22,1)',
      );
      part(
        '.bc-tired',
        [
          { opacity: 0, transform: 'translate(-4px,-9px) rotate(6deg) scale(.94,1.05)' },
          { opacity: 1, transform: 'translate(-4px,-9px) rotate(6deg) scale(.94,1.05)', offset: 0.025 },
          { opacity: 1, transform: 'translate(0,-2px) rotate(1deg) scale(.99,1.01)', offset: 0.21 },
          { opacity: 1, transform: 'scale(1.055,.89)', offset: 0.46 },
          { opacity: 1, transform: 'scale(.985,1.025)', offset: 0.75 },
          { opacity: 1, transform: 'none' },
        ],
        410,
        1710,
        'linear',
      );
      part(
        '.bc-flat',
        [{ transform: 'none' }, { transform: 'scale(1,1.023)', offset: 0.5 }, { transform: 'none' }],
        2350,
        2260,
      );
    }
    function stopPen() {
      inkPose = null;
      spinQueued = false;
      gleam?.cancel();
      gleam = null;
      for (const e of [mark, tail]) e.removeAttribute('style');
      mark.style.opacity = tail.style.opacity = inkCount ? '1' : '0';
    }
    function settle(count = 0) {
      if (closed || done) return;
      inkCount = count;
      stopPen();
      spinAt = respondedAt = -99;
      // Don't carry a half-spun pen or an old pointer target into a new view.
      target = [0, 0];
      gaze = [0, 0];
      autoAt = Math.max(autoAt, elapsed + 1.4);
      familyPose(elapsed);
    }
    function write(adding, count) {
      if (closed || done) return;
      autoAt = elapsed + 12;
      // A preset can change several rows at once. The slip follows the actual selection.
      if (!active()) { settle(count); return; }
      inkCount = count;
      spinAt = -99;
      stopPen();
      faceArt.style.opacity = fx.twirl.style.opacity = stage.happy.style.opacity = 0;
      stage.eyes.style.opacity = stage.brow.style.opacity = stage.smile.style.opacity = 1;
      mark.style.opacity = '1';
      writeInk(adding);
      if (adding)
        gleam = sparkle.animate(
          [
            { opacity: 0, transform: 'scale(0)' },
            { opacity: 1, transform: 'scale(1) rotate(12deg)', offset: 0.42 },
            { opacity: 0, transform: 'scale(0) rotate(45deg)' },
          ],
          { duration: 430, delay: 490 },
        );
    }
    function cancelNap() {
      for (const a of anims) a.cancel();
      anims.length = 0;
    }
    function receipt(lines, total) {
      const tmpl = $('.bc-handoff');
      if(tmpl) {
        if(!lines.length && !total) return;
        tmpl.replaceWith(tmpl.content);
        bindCuddle(part('resulttaro'),'result')(1);
        seat(part('resulttaro'))(-4);
        dustPaw({grip:part('resultgrip'),arm:part('resultdustArm'),fold:part('resultdustFold'),free:part('resultrestPaw')},15,180);
      }
      const entries = $('.bc-entries');
      entries.replaceChildren();
      const sum = $('.bc-sum');
      sum.textContent = total;
      sum.removeAttribute('textLength');
      if (String(total).length > 7) {
        sum.setAttribute('textLength', '119');
        sum.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
      const rows =
        lines.length > 4
          ? [...lines.slice(0, 3), { label: `+${lines.length - 3} more`, value: '' }]
          : lines;
      rows.forEach(({ label, value }, i) => {
        for (const right of [false, true]) {
          const node = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          node.setAttribute('x', right ? 288 : 111);
          node.setAttribute('y', 366 + i * 33);
          const chars = Array.from(String(label));
          node.textContent = right
            ? value
            : chars.length > 15
              ? chars.slice(0, 14).join('') + '…'
              : label;
          if (right) {
            node.setAttribute('text-anchor', 'end');
            node.setAttribute('font-size', '16.5');
          }
          if (!right || String(value).length >= 7) {
            node.setAttribute('textLength', right ? 69 : chars.length > 10 ? 103 : 87);
            node.setAttribute('lengthAdjust', 'spacingAndGlyphs');
          }
          entries.append(node);
        }
      });
    }
    function finish(lines, total) {
      if (closed) return;
      cancelNap();
      stopPen();
      done = true;
      scene.classList.add('bc-done');
      receipt(lines, total);
      sync();
    }
    function reset() {
      if (closed) return;
      cancelNap();
      done = false;
      scene.classList.remove('bc-done');
      receipt([], '');
      inkCount = 0;
      stopPen();
      elapsed = 0;
      clearBeats();
      respondedAt = -1e6;
      familyPose(0);
      sync();
    }
    function still() {
      return motionOff;
    }
    // Reading the live query every frame can swallow a change in Edge.
    function motionChanged(event) {
      motionOff = event.matches;
      sync();
    }
    function active() {
      return visible && !document.hidden && !closed && !covered && !paused && !still() && scene.isConnected;
    }
    function tick(t) {
      frameId = 0;
      if (done || !active()) return;
      if (lastTick == null) lastTick = t - 34;
      if (t - lastTick >= (elapsed - spinAt < 2.3 || inkPose ? 14 : 31)) {
        elapsed += Math.min(0.09, (t - lastTick) / 1000);
        lastTick = t;
        familyPose(elapsed);
        inkPose?.();
      }
      frameId = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frameId);
      lastTick = null;
      if (closed) return;
      if (still()) {
        stopPen();
        cancelNap();
        elapsed = 0;
        clearBeats();
        respondedAt = -1e6;
        familyPose(0);
      }
      const run = active();
      scene.classList.toggle('bc-live', run);
      if (run && !done) frameId = requestAnimationFrame(tick);
      if (run && done && !anims.length) playNap();
      for (const a of gleam ? [...anims, gleam] : anims) {
        if (!run && a.playState === 'running') a.pause();
        else if (run && a.playState === 'paused') a.play();
      }
    }
    function label() {
      btn.title = paused ? 'Play café animation' : 'Pause café animation';
      btn.setAttribute('aria-label', btn.title);
      btn.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${paused ? 'M5 3L16 10 5 17Z' : 'M5 4H8V16H5ZM12 4H15V16H12Z'}"/></svg>`;
    }
    btn.onclick = () => {
      paused = !paused;
      label();
      scene.dataset.paused = String(paused);
      sync();
    };
    label();
    // Decorative layers never take focus. Use the same actions for taps & keyboard input.
    const reactions = [
      ['spin', 'Spin the pen'],
      ['work', 'Give Matcha a chore'],
      ['hug', 'Hug Taro’s teddy'],
    ];
    for (const [key, name] of reactions) {
      const hit = document.createElement('button');
      hit.type = 'button';
      hit.dataset.reaction = key;
      hit.setAttribute('aria-label', name);
      hit.onclick = () => fire(key);
      scene.append(hit);
    }
    scene.onpointermove = (e) => {
      if (!active() || done) return;
      const rect = scene.getBoundingClientRect();
      point(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        ((e.clientY - rect.top) * 2) / rect.height - 1,
      );
    };
    scene.onpointerleave = () => point(0, 0);
    const observer = new IntersectionObserver((items) => {
      visible = items.at(-1).isIntersecting;
      sync();
    });
    observer.observe(scene);
    const dialogs = new MutationObserver(() => {
      covered = !!document.querySelector('dialog[open]');
      sync();
    });
    if (!scene.closest('dialog')) {
      for (const dialog of document.querySelectorAll('dialog')) {
        dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] });
      }
    }
    media.addEventListener('change', motionChanged);
    document.addEventListener('visibilitychange', sync);
    function destroy() {
      if (closed) return;
      closed = true;
      observer.disconnect();
      dialogs.disconnect();
      cancelAnimationFrame(frameId);
      stopPen();
      cancelNap();
      media.removeEventListener('change', motionChanged);
      document.removeEventListener('visibilitychange', sync);
      btn.onclick = null;
      scene.remove();
      mounts.delete(host);
    }
    reset();
    const api = { write, settle, finish, reset, destroy, receipt };
    mounts.set(host, api);
    return api;
  }
  window.BerryScene = { mount };
})();

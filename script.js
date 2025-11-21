const centerbox = document.querySelector('span')


const songarr = [
    {
        keypress: 'a',
        song: 28
    },
    {
        keypress: 's',
        song: 29
    },
    {
        keypress: 'd',
        song: 30
    },
    {
        keypress: 'f',
        song: 31
    },
    {
        keypress: 'g',
        song: 32
    },
    {
        keypress: 'h',
        song: 33
    },
    {
        keypress: 'j',
        song: 34
    },
    {
        keypress: 'k',
        song: 35
    },
    {
        keypress: 'l',
        song: 36
    },
    {
        keypress: 'r',
        song: 37
    },
    {
        keypress: 'i',
        song: 38
    }
]

const piano = document.querySelector('.piano')
let pianobtn = ''
songarr.forEach(function (elem, index) {
    pianobtn += `<button onClick="btnclick(${index})" id=${elem.keypress}>${elem.keypress}</button>`
})
piano.innerHTML = pianobtn

document.body.addEventListener('keydown', function (dets) {
    const detvalue = dets.key.toLocaleLowerCase();
    songarr.forEach(function (elem) {
        if (elem.keypress == detvalue) {
            btnactive(detvalue)
            audiochecker(detvalue, elem.song)
        }
    })

})
function btnclick(index) {
    const getsong = songarr[index]
    btnactive(getsong.keypress)
    audiochecker(getsong.keypress, getsong.song)
}

function btnactive(value) {
    const btn = document.getElementById(value)
    btn.style.scale = .95
    btn.style.backgroundColor = '#dadada'

    setTimeout(() => {
        btn.style.scale = 1
        btn.style.backgroundColor = '#fff'
    }, 200);
}

function audiochecker(keyname, song) {
    audiomaker(song).play();
    centerbox.innerHTML = keyname
}

function audiomaker(val) {
    const newauido = new Audio(`./sounds/${val}.mp3`)
    return newauido
}
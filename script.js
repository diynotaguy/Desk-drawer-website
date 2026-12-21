const magnified_size = 80;
const unmagnified_size = 25;
let bg_size = unmagnified_size;

const travel = 7; // no. of pixels glass travels per key press

const glass = document.querySelector(".magnifying-glass")
const handle = document.querySelector(".handle")
const desk = document.querySelector(".desk");

const glass_x_limit = desk.clientWidth - glass.offsetWidth;
const glass_y_limit = desk.clientHeight - glass.offsetHeight;
//clientWidth excludes border, offsetWidth includes border


let pos = {
    x : 0,
    y : 0,
}

const objects = document.querySelectorAll(".object");
let obj_pos = [];
for (const object of objects) {
    object.style.backgroundSize = bg_size + "px"

    let x_offset = (glass.offsetWidth - object.offsetWidth)/2
    let y_offset = (glass.offsetHeight - object.offsetHeight)/2
    
    let x = object.offsetLeft - x_offset;
    let y = object.offsetTop - y_offset;
    obj_pos.push([x, y]);
}


const controller = {
    "ArrowUp" : {pressed: false, func: move_up},
    "ArrowDown" : {pressed: false, func: move_down},
    "ArrowLeft" : {pressed: false, func: move_left},
    "ArrowRight" : {pressed: false, func: move_right}
}

let count = 0;
document.onkeyup = function (event) {
    controller[event.key].pressed = false
}

function move_up(c) {
    c.y -= travel
    return c
}
function move_down(c) {
    c.y += travel
    return c
}
function move_left(c) {
    c.x -= travel
    return c
}
function move_right(c) {
    c.x += travel
    return c
}


document.onkeydown = function (event) {
    controller[event.key].pressed = true

    for (key of Object.keys(controller)) {
        if (controller[key].pressed) {
            pos = controller[key].func(pos);
        }
    }

    let current_pos = {
        x : glass.style.left,
        y : glass.style.top
    }

    // limits glass from leaving desk
    if (pos.x < 0) pos.x = 0;
    if (pos.x > glass_x_limit) pos.x = glass_x_limit;
    if (pos.y < 0) pos.y = 0;
    if (pos.y > glass_y_limit) pos.y = glass_y_limit;

    // rotates glass handle
    let r = controller.ArrowRight.pressed;
    let l = controller.ArrowLeft.pressed;
    if (r && !l) {
        handle.classList.remove("left")
        handle.classList.remove("mid")
    }
    else if (r == l) {
        handle.classList.remove("left")
        handle.classList.add("mid")
    }
    else {
        handle.classList.remove("mid")
        handle.classList.add("left")
    }


    // moves glass
    glass.style.left = pos.x + "px";
    glass.style.top = pos.y + "px";


    // varies size of objects according to glass position
    for (let index = 0; index < objects.length; index++) {
        let x_offset = Math.abs(pos.x - obj_pos[index][0])
        let y_offset = Math.abs(pos.y - obj_pos[index][1])
        let resultant_offset = Math.sqrt(x_offset**2 + y_offset ** 2);

        if (x_offset < glass.clientWidth/2 && y_offset < glass.clientHeight/2) {
            bg_size = (magnified_size - resultant_offset * (magnified_size-unmagnified_size)/(glass.clientWidth/2));
            bg_size = Math.round(bg_size)
        }
        else {
            bg_size = unmagnified_size
        }

        objects[index].style.backgroundSize = bg_size + "px";
        
    }

};
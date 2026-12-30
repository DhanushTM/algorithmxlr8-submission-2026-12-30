const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0]);
const nums = data[1].split(/\s+/).map(Number);

// Write your solution here.
// Print nums after moving all zeroes to the end, preserving the
// relative order of the non-zero elements, space-separated.
function MoveZeroesToEnd(nums,n){
    let j = -1;
    for(let i = 0;i<n;i++){
        if(nums[i] === 0){
            j = i;
            break;
        }
    }
    if(j === -1) {
        console.log(nums);
        return;
    }
    for(let i = j+1;i<n;i++){
        if(nums[i] !== 0){
            [nums[i], nums[j]] = [nums[j], nums[i]];
            j++;
        }
    }
    console.log(nums);
}

MoveZeroesToEnd(nums, n);
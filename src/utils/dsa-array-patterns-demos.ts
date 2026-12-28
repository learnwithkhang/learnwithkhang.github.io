// Step lists for the demos of dsa-array-patterns. Each step is one move of the algorithm, with a note that is true after it.
interface Note { en: string; vi: string }

interface BannerStep { left: number; right: number; area: number; best: number; note: Note }

export function bannerSteps(poles: number[]): BannerStep[] {
  const steps: BannerStep[] = [];
  let left = 0;
  let right = poles.length - 1;
  let best = 0;
  while (left < right) {
    const a = poles[left];
    const b = poles[right];
    const area = (right - left) * Math.min(a, b);
    const found = area > best;
    best = Math.max(best, area);
    const side = a <= b;
    const low = Math.min(a, b);
    steps.push({
      left, right, area, best,
      note: {
        en: `Width ${right - left} × height ${low} = ${area}${found ? ', a new best' : ''}. The ${side ? 'left' : 'right'} pole (${low}) ${a === b ? 'ties' : 'is the shorter one'}: no narrower banner on it can beat ${area}, so it is dropped.`,
        vi: `Rộng ${right - left} × cao ${low} = ${area}${found ? ', kỷ lục mới' : ''}. Cột ${side ? 'trái' : 'phải'} (${low}) ${a === b ? 'bằng cột kia' : 'thấp hơn'}: mọi banner hẹp hơn dùng cột này đều không vượt được ${area}, nên bỏ nó.`,
      },
    });
    if (side) left += 1;
    else right -= 1;
  }
  return steps;
}

interface WindowStep { left: number; right: number; total: number; best: number; note: Note }

/** right is the last day inside the window; left > right means the window is empty. */
export function windowSteps(volumes: number[], target: number): WindowStep[] {
  const steps: WindowStep[] = [];
  let best = 0;
  let total = 0;
  let left = 0;
  for (let right = 0; right < volumes.length; right++) {
    total += volumes[right];
    const enough = total >= target;
    const last = right === volumes.length - 1;
    steps.push({
      left, right, total, best,
      note: {
        en: `Grow: take in ${volumes[right]}. Total ${total}, ${enough ? `at least ${target}, so shrink from the left` : `still under ${target}, ${last ? `and no trades are left${best ? '' : ', so no run reaches it'}` : 'so grow again'}`}.`,
        vi: `Nới ra: thêm ${volumes[right]}. Tổng ${total}, ${enough ? `đã đủ ${target}, giờ co từ bên trái` : `chưa tới ${target}, ${last ? `mà đã hết lệnh${best ? '' : ', nên không đoạn nào đủ'}` : 'nới tiếp'}`}.`,
      },
    });
    while (total >= target) {
      const length = right - left + 1;
      const found = best === 0 || length < best;
      if (found) best = length;
      const gone = volumes[left];
      total -= gone;
      left += 1;
      const again = total >= target;
      steps.push({
        left, right, total, best,
        note: {
          en: `The run had length ${length}${found ? ', the shortest so far' : ''}. Drop ${gone}: total ${total}, ${again ? 'still enough, shrink again' : `under ${target}`}.`,
          vi: `Đoạn vừa rồi dài ${length}${found ? ', ngắn nhất tới lúc này' : ''}. Bỏ ${gone}: tổng còn ${total}, ${again ? 'vẫn đủ, co tiếp' : `tụt dưới ${target}`}.`,
        },
      });
    }
  }
  return steps;
}

interface StackStep { day: number; stack: number[]; waits: (number | null)[]; note: Note }

export function stackSteps(prices: number[]): StackStep[] {
  const steps: StackStep[] = [];
  const stack: number[] = [];
  const waits: (number | null)[] = prices.map(() => null);
  prices.forEach((price, day) => {
    while (stack.length && price > prices[stack[stack.length - 1]]) {
      const earlier = stack.pop()!;
      waits[earlier] = day - earlier;
      steps.push({
        day, stack: [...stack], waits: [...waits],
        note: {
          en: `${price} is higher than ${prices[earlier]} (day ${earlier}). Pop day ${earlier}: it waited ${day - earlier}.`,
          vi: `${price} cao hơn ${prices[earlier]} (ngày ${earlier}). Pop ngày ${earlier}: nó đã chờ ${day - earlier} ngày.`,
        },
      });
    }
    stack.push(day);
    steps.push({
      day, stack: [...stack], waits: [...waits],
      note: {
        en: `Push day ${day} (${price}). It now waits for a higher price.`,
        vi: `Push ngày ${day} (${price}). Giờ nó đứng chờ một giá cao hơn.`,
      },
    });
  });
  const last = steps[steps.length - 1];
  if (last) {
    const left = last.stack.length;
    steps.push({
      day: prices.length, stack: last.stack, waits: last.waits.map((w) => w ?? 0),
      note: {
        en: `No more days. The ${left} still on the stack never saw a higher price, so ${left === 1 ? 'its answer is' : 'their answers are'} 0.`,
        vi: `Hết ngày. ${left} ngày còn trong stack không gặp giá nào cao hơn, nên đáp án là 0.`,
      },
    });
  }
  return steps;
}

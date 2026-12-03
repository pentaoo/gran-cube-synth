export function approach(value,target,amount,epsilon=.001){
  const next=value+(target-value)*amount;
  return Math.abs(next-target)<epsilon?target:next;
}

export function approachColor(color,target,amount){
  color.r=approach(color.r,target.r,amount);
  color.g=approach(color.g,target.g,amount);
  color.b=approach(color.b,target.b,amount);
  return !color.equals(target);
}

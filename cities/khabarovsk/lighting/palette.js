// Multipliers in linear colour space, applied once after each astronomical sky update.
export function palette(alt,cloud=0.25){
  const clip=x=>Math.min(1,Math.max(0,x));
  const dusk=clip((13-alt)/10)*clip((alt+6)/7)*(1-.8*cloud);
  const dark=clip(-alt/9);
  return {
    sun:[.91+.14*dusk,.94-.08*dusk,.98-.16*dusk],
    sky:[.81+.38*dark,.92+.43*dark,1.08+.38*dark],
    ground:[.84+.52*dark,.84+.31*dark,.96+.22*dark],
    fog:[.86+.25*dusk,.95-.1*dusk,.99+.10*dark],
    haze:1.55+.6*dusk,
    lamps:.41*dusk
  };
}

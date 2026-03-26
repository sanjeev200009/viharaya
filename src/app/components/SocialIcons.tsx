import svgPaths from "../../imports/svg-pzd2pgp4n7";

function FacebookIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7.33px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0_0.37%_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6669 10.6276">
            <path d={svgPaths.p2aa8c180} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0.06%_0.02%_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6604 10.6646">
            <path d={svgPaths.p2c198300} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[24.32%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.47917 5.47917">
            <path d={svgPaths.p3ef5ef80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[17.3%_17.3%_70.7%_70.7%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.27917 1.27917">
            <path d={svgPaths.p1d904200} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TwitterIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7.33px] size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0.48%_0_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.616 10.6666">
            <path d={svgPaths.p1dd1f400} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LinkedInIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
          <path d={svgPaths.p374eeb00} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

export function SocialIcons() {
  return (
    <div className="absolute content-stretch flex gap-[8.5px] items-center left-[1294px] top-[10px]">
      <FacebookIcon />
      <InstagramIcon />
      <TwitterIcon />
      <LinkedInIcon />
    </div>
  );
}
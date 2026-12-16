export const carouselControlsHTML = `<div class="carousel__controls" part="carousel__controls">
  <div class="carousel__pips" part="carousel__pips"></div>
  <div class="carousel__progress carousel__progress-xs" part="carousel__progress-xs">
    <input type="range" min="1" max="100" value="1" step="1" />
  </div>
  <div class="carousel__progress carousel__progress-sm" part="carousel__progress-sm">
    <input type="range" min="1" max="100" value="1" step="1" />
  </div>
  <div class="carousel__progress carousel__progress-md" part="carousel__progress-md">
    <input type="range" min="1" max="100" value="1" step="1" />
  </div>
</div>`;

export const progressPercent = (value, total): string => {

  const returnValue = ((value-1) / (total-1)) * 100;

  if (isNaN(returnValue)) {
    return '100%';
  }

  return returnValue + '%';
};

export const updateProgressCompleteClass = (carouselProgress: HTMLElement, carouselProgressSM: HTMLElement, carouselProgressMD: HTMLElement): void => {

  if(parseInt(carouselProgress.getAttribute('max')) <= parseInt(carouselProgress.getAttribute('step'))) {
    carouselProgress?.classList.add('carousel__progress--complete');
  } else {
    carouselProgress?.classList.remove('carousel__progress--complete');
  }

  if(parseInt(carouselProgressSM.getAttribute('max')) <= parseInt(carouselProgressSM.getAttribute('step'))) {
    carouselProgressSM?.classList.add('carousel__progress--complete');
  } else {
    carouselProgressSM?.classList.remove('carousel__progress--complete');
  }

  if(parseInt(carouselProgressMD.getAttribute('max')) <= parseInt(carouselProgressMD.getAttribute('step'))) {
    carouselProgressMD?.classList.add('carousel__progress--complete');
  } else {
    carouselProgressMD?.classList.remove('carousel__progress--complete');
  }
};

export const addHelperClasses = (carouselElement: HTMLElement, attributes: NamedNodeMap, itemCount: number) => {

  carouselElement.setAttribute('data-count', itemCount);

  // move the data attributes from the component to the wrapper
  Array.from(attributes).forEach(attr => {
    if(attr.name.startsWith('data-')) {
      carouselElement.setAttribute(attr.name, attr.value);
    }
  });

  const nthChildren = [3, 4, 5, 6, 10, 15, 20];

  nthChildren.forEach(nth => {
    if(itemCount >= nth) {
      carouselElement.classList.add(`has-${nth}nth`);
    }
  });

  // Set the current value to the first item in the carousel
  carouselElement.setAttribute('data-current', 1);
};

export const addCarouselEvents = (carouselElement: HTMLElement, itemCount, carouselProgress: HTMLInputElement, carouselProgressSM: HTMLInputElement, carouselProgressMD: HTMLInputElement): void => {
  // Implementation for adding carousel events goes here

  carouselElement.addEventListener('scrollsnapchange', (event) => {
    const snapTargetInlineElement = event.snapTargetInline;
    const child = Array.from(snapTargetInlineElement.parentElement.children).indexOf(snapTargetInlineElement) + 1;

    if (child != carouselElement.getAttribute('data-current')) {
      const customEvent = new CustomEvent(`snap-to`, {
        detail: {
          item: child,
        },
      });

      const root = carouselElement.getRootNode();
      (root instanceof ShadowRoot ? root.host : carouselElement).dispatchEvent(customEvent);
      carouselElement.setAttribute('data-current', child);
    }

    carouselProgress.value = child;

    carouselProgress.style.setProperty('--percent', progressPercent(child, itemCount));

    carouselProgressSM.value = child;

    carouselProgressSM.style.setProperty(
      '--percent',
      progressPercent(child, carouselProgressSM?.getAttribute('max'))
    );
    carouselProgressMD.value = child;
    carouselProgressMD.style.setProperty(
      '--percent',
      progressPercent(child, carouselProgressMD?.getAttribute('max'))
    );

  });

  let stepperInterval,
    stepperEvent = 'mouseup',
    stepperStart = 'mousedown';

  if ('ontouchstart' in document.documentElement) {
    stepperEvent = 'touchend';
    stepperStart = 'touchstart';
  }

  carouselProgress.setAttribute('max', itemCount);
  carouselProgress.style.setProperty('--percent', progressPercent(carouselProgress.value, itemCount));

  carouselProgress.addEventListener(stepperStart, () => {
    clearInterval(stepperInterval);
    stepperInterval = setInterval(function () {
      carouselProgress.style.setProperty('--percent', progressPercent(carouselProgress.value, itemCount));
    }, 10);
  });

  carouselProgress.addEventListener(stepperEvent, function () {
    clearInterval(stepperInterval);
  });

  carouselProgress.addEventListener('change', () => {

    clearInterval(stepperInterval);
    carouselProgress.style.setProperty('--percent', progressPercent(carouselProgress.value, itemCount));
    const scrollTo = Math.floor((carouselElement.scrollWidth / itemCount) * (carouselProgress.value - 1));

    carouselElement.scrollTo({
      top: 0,
      left: scrollTo,
      behavior: 'smooth',
    });
  });

  // SM Progress bar
  const smStep = parseInt(carouselElement.getAttribute('data-smcols') ? carouselElement.getAttribute('data-smcols') : '1');
  const smItemCount = ((Math.floor(itemCount / smStep) - 1) * smStep) + 1;
  const SMMax = smItemCount;

  carouselProgressSM.setAttribute('max', SMMax);
  carouselProgressSM.setAttribute('step', smStep);

  carouselProgressSM.style.setProperty(
    '--percent',
    progressPercent(carouselProgressSM.value, carouselProgressSM?.getAttribute('max'))
  );

  carouselProgressSM.addEventListener(stepperStart, () => {
    clearInterval(stepperInterval);
    stepperInterval = setInterval(function () {
      carouselProgressSM.style.setProperty(
        '--percent',
        progressPercent(carouselProgressSM.value, smItemCount)
      );
    });
  });

  carouselProgressSM.addEventListener(stepperEvent, function () {
    clearInterval(stepperInterval);
  });

  carouselProgressSM.addEventListener('change', () => {
    clearInterval(stepperInterval);

    carouselProgressSM.style.setProperty(
      '--percent',
      progressPercent(carouselProgressSM.value, carouselProgressSM?.getAttribute('max'))
    );
    const scrollTo = Math.floor((carouselElement.scrollWidth / itemCount) * (carouselProgressSM.value - 1));

    carouselElement.scrollTo({
      top: 0,
      left: scrollTo,
      behavior: 'smooth',
    });
  });

  // MD Progress bar

  const mdStep = parseInt(carouselElement.getAttribute('data-mdcols') ? carouselElement.getAttribute('data-mdcols') : '1');
  const mdItemCount = ((Math.floor(itemCount / mdStep) - 1) * mdStep) + 1;
  const mdMax = mdItemCount;

  carouselProgressMD.setAttribute('max', mdMax);
  carouselProgressMD.setAttribute('step', mdStep);

  carouselProgressMD.style.setProperty(
    '--percent',
    progressPercent(carouselProgressMD.value, carouselProgressMD?.getAttribute('max'))
  );

  carouselProgressMD.addEventListener(stepperStart, () => {
    clearInterval(stepperInterval);
    stepperInterval = setInterval(function () {
      carouselProgressMD.style.setProperty(
        '--percent',
        progressPercent(carouselProgressMD.value, carouselProgressMD?.getAttribute('max'))
      );
    });
  });

  carouselProgressMD.addEventListener(stepperEvent, function () {
    clearInterval(stepperInterval);
  });

  carouselProgressMD.addEventListener('change', () => {
    clearInterval(stepperInterval);

    carouselProgressMD.style.setProperty(
      '--percent',
      progressPercent(carouselProgressMD.value, carouselProgressMD?.getAttribute('max'))
    );
    const scrollTo = Math.floor((carouselElement.scrollWidth / itemCount) * (carouselProgressMD.value - 1));

    carouselElement.scrollTo({
      top: 0,
      left: scrollTo,
      behavior: 'smooth',
    });
  });
};

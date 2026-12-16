import { trackComponent, trackComponentRegistered } from '../_global';
import { addHelperClasses, addCarouselEvents, carouselControlsHTML, progressPercent, updateProgressCompleteClass } from '../../modules/carousel';

trackComponentRegistered('iam-carousel');

class iamCarousel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const assetLocation = document.body.hasAttribute('data-assets-location')
      ? document.body.getAttribute('data-assets-location')
      : '/assets';

    const loadCSS = `@import "${assetLocation}/css/components/carousel.component.css";`;
    const template = document.createElement('template');

    template.innerHTML = /* HTML */ `
      <style>
        ${loadCSS}
      </style>

      <div class="carousel">
        <slot></slot>
        ${carouselControlsHTML}
      </div>
    `;
    this.shadowRoot?.appendChild(template.content.cloneNode(true));
  }

  generateThumbnailList = (carouselComponent): any => {
    const thumbnailImages = [];

    Array.from(carouselComponent.querySelectorAll(':scope > :is(div,iam-card)')).forEach((slide, index) => {
      if (slide.hasAttribute('data-thumbnail')) {
        thumbnailImages[index] = slide.getAttribute('data-thumbnail');
      }
    });

    return thumbnailImages;
  };

  generatePipsHTML = (carouselComponent, thumbnailImages): string => {
    const itemCount = carouselComponent.querySelectorAll(':scope > :is(div,iam-card):not(.carousel__controls)').length;

    let pips = '';
    for (let i = 1; i <= itemCount; i++) {
      let pipContent = null;
      let pipClass = '';

      if (thumbnailImages.length && thumbnailImages[i - 1]) {
        pipClass = 'has-thumbnail';
        pipContent = `<img src="${thumbnailImages[i - 1]}" alt="Slide ${i}" height="148"/>`;
      } else {
        pipContent = `Slide ${i}`;
      }

      pips += `<button class="control-${i} ${pipClass}" data-slide="${i}" ${i == 1 ? 'aria-current' : ''}>${pipContent}</button>`;
    }

    return pips;
  };

  connectedCallback(): void {

    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const carouselElement = this.shadowRoot.querySelector('.carousel');
    const carouselProgress = this.shadowRoot.querySelector('.carousel__progress-xs [type="range"]');
    const carouselProgressSM = this.shadowRoot.querySelector('.carousel__progress-sm [type="range"]');
    const carouselProgressMD = this.shadowRoot.querySelector('.carousel__progress-md [type="range"]');


    const items = this.querySelectorAll(':scope > *:not(.carousel__controls)');
    const itemCount = items.length;

    items.forEach((item, index) => {
      item.setAttribute('data-child', index + 1);
    });

    addHelperClasses(carouselElement, this.attributes, itemCount);

    addCarouselEvents(carouselElement, itemCount, carouselProgress, carouselProgressSM, carouselProgressMD);



    // #region update progress complete class
    // This section updates the 'carousel__progress--complete' class based on the progress percentage.
    updateProgressCompleteClass(carouselProgress, carouselProgressSM, carouselProgressMD);
    // #endregion

    // #region Thumbnails
    const carouselPips = this.shadowRoot.querySelector('.carousel__pips');

    if (carouselElement.querySelector('[data-thumbnail]')) {
      const thumbnailImages = this.generateThumbnailList(carouselElement);
      carouselElement.classList.add('thumbnails');
      carouselPips.innerHTML = this.generatePipsHTML(carouselElement, thumbnailImages);
    }

    carouselPips.addEventListener('click', (event) => {
      carouselPips?.querySelector('[aria-current]')?.removeAttribute('aria-current');
      if (event.target.closest('button[data-slide]')) {
        event.target.closest('button[data-slide]').setAttribute('aria-current', 'true');

        const scrollTo = Math.floor(
          (carouselElement.scrollWidth / itemCount) *
            event.target.closest('button[data-slide]').getAttribute('data-slide')
        );

        carouselElement.scrollTo({
          top: 0,
          left: scrollTo,
          behavior: 'smooth',
        });
      }
    });
    // #endregion
  }
}

export default iamCarousel;

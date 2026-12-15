const routes: Array<any> = [
  { name: 'Home', path: '/', component: () => import('./views/Home.vue') },

  {
    name: 'Search',
    path: '/search',
    component: () => import('./views/Search.vue'),
    meta: { title: 'Search | iamkey' },
  },
  {
    /* Foundations */ path: '/foundations',
    component: () => import(/* webpackChunkName: "foundations" */ './views/Foundations.vue'),
    children: [
      {
        path: '',
        name: 'Foundations',
        meta: {
          title: 'Foundations | iamkey',
        },
        component: () => import('./views/foundations/Index.vue'),
      },
      {
        name: 'Principles',
        path: 'principles',
        component: () => import('./views/foundations/Principles.vue'),
        meta: { title: 'Principles | iamkey' },
        searchterms: 'relative units, variables, progressively enhance',
      },
      {
        path: 'accessibility',
        name: 'Accessibility',
        meta: {
          title: 'Accessibility | Foundations | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/foundations/Accessibility.vue'),
        searchterms: 'wave, lighthouse',
      },
      {
        path: 'colours',
        name: 'Colours',
        meta: {
          title: 'Colours | Foundations | iamkey',
          status: 'stable',
          ver: '7.8.0',
        },
        component: () => import('./views/foundations/Colours.vue'),
        searchterms: 'light mode, dark mode, background, palette, slate, gradient, high contrast',
      },
      {
        path: 'spacing',
        name: 'Spacing',
        meta: {
          title: 'Spacing | Foundations | iamkey',
          status: 'stable',
          ver: '7.8.0',
        },
        component: () => import('./views/foundations/Spacing.vue'),
        searchterms:
          'grid, baseline, line heights, vertical rhythm, root, vertical, margin, padding, breakpoints, scaling',
      },
      {
        path: 'layout',
        name: 'Layout',
        meta: {
          title: 'Layout | Foundations | iamkey',
        },
        component: () => import('./views/foundations/Layout.vue'),
        searchterms:
          'grid, baseline, line heights, vertical rhythm, root, vertical, margin, padding, breakpoints, scaling',
      },
      {
        path: 'content',
        name: 'Content style guide',
        meta: {
          title: 'Content | Foundations | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/foundations/ContentFormats.vue'),
      },
      {
        path: 'utilities',
        name: 'Utility Classes',
        meta: {
          title: 'Utility Classes | Foundations | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/foundations/Utilities.vue'),
      },
      {
        path: 'animation',
        name: 'Animation',
        meta: {
          title: 'Animation | Foundations | iamkey',
        },
        component: () => import('./views/foundations/Animation.vue'),
      },
      {
        path: 'dynamic-events',
        name: 'Dynamic Events (alpha)',
        meta: {
          title: 'Dynamic Events | Foundations | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/foundations/DynamicEvents.vue'),
      },
    ],
  },
  {
    /* Elements */ path: '/elements',
    component: () => import(/* webpackChunkName: "elements" */ './views/Elements.vue'),
    children: [
      {
        path: '',
        name: 'Elements',
        meta: {
          title: 'Elements | iamkey',
        },
        component: () => import('./views/elements/Index.vue'),
      },
      {
        path: 'logos',
        name: 'Logos (alpha)',
        meta: {
          title: 'Logos | Elements | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/elements/Logos.vue'),
        searchterms: 'brand, identity',
      },
      {
        path: 'icons',
        name: 'Icons',
        meta: {
          title: 'Icons | Elements | iamkey',
        },
        component: () => import('./views/elements/Icons.vue'),
        searchterms: 'svg, status, font awesome',
      },
      {
        path: 'media',
        name: 'Media (alpha)',
        meta: {
          title: 'Media | Elements | iamkey',
        },
        component: () => import('./views/elements/Media.vue'),
        searchterms: 'youtube',
      },
      {
        path: 'illustrations',
        name: 'Illustrations',
        meta: {
          title: 'Illustrations | Elements | iamkey',
        },
        component: () => import('./views/elements/Illustrations.vue'),
        searchterms: 'svg, presentation',
      },
      {
        path: 'type',
        name: 'Typography',
        meta: {
          title: 'Typography | Elements | iamkey',
          status: 'qa',
        },
        component: () => import('./views/elements/Type.vue'),
        searchterms: 'headings, body, lead, small, blockquote, stat',
      },
      {
        path: 'lists',
        name: 'Lists',
        meta: {
          title: 'Lists | Elements | iamkey',
        },
        component: () => import('./views/elements/Lists.vue'),
        searchterms: 'unordered, ordered, tick, breadcrumb',
      },
      {
        path: 'stepper',
        name: 'Stepper',
        meta: {
          title: 'Stepper | Elements | iamkey',
        },
        component: () => import('./views/components/StepperDocV2.vue'),
      },
      {
        path: 'badges',
        name: 'Badges (alpha)',
        meta: {
          title: 'Badges (alpha) | Elements | iamkey',
        },
        component: () => import('./views/elements/BadgesDoc.vue'),
      },
      {
        path: 'tags',
        name: 'Tags',
        meta: {
          title: 'Tags | Elements | iamkey',
        },
        component: () => import('./views/elements/TagsDoc.vue'),
      },
      {
        path: 'progress',
        name: 'Progress (alpha)',
        meta: {
          title: 'Progress | Elements | iamkey',
        },
        component: () => import('./views/elements/ProgressDoc.vue'),
        searchterms: 'percentage',
      },
      {
        path: 'container',
        name: 'Container (alpha)',
        meta: {
          title: 'Container | Elements | iamkey',
        },
        component: () => import('./views/elements/Container.vue'),
        searchterms: 'fundamental, backgrounds, curve',
      },
      {
        path: 'panel',
        name: 'Admin panel',
        meta: {
          title: 'Admin panel | Elements | iamkey',
        },
        component: () => import('./views/elements/PanelDoc.vue'),
        searchterms: 'admin, tabs',
      },
      {
        path: 'highlight',
        name: 'Highlight',
        meta: {
          title: 'Highlight | Elements | iamkey',
        },
        component: () => import('./views/elements/Highlight.vue'),
        searchterms: 'highlight, promo, add',
      },
      {
        path: 'feature',
        name: 'Feature',
        meta: {
          title: 'Feature | Elements | iamkey',
        },
        component: () => import('./views/elements/Feature.vue'),
        searchterms: 'highlight, promo, add',
      },
      {
        path: 'tables',
        name: 'Table Element',
        meta: {
          title: 'Tables | Elements | iamkey',
        },
        component: () => import('./views/elements/Tables.vue'),
        searchterms: 'rows, columns',
      },
      {
        path: 'details',
        name: 'Details (alpha)',
        meta: {
          title: 'Details | Elements | iamkey',
        },
        component: () => import('./views/elements/Details.vue'),
        searchterms: 'details, accordion, summary',
      },
      {
        path: 'dialog',
        name: 'Dialog',
        meta: {
          title: 'Dialog | Elements | iamkey',
        },
        component: () => import('./views/elements/DialogDoc.vue'),
        searchterms:
          'focused, direct, helpful, response, notify, passive, transactional, acknowledgement, multi-step, inline notification, snackbar, banner, dismissal',
      },
      {
        path: 'nonmodal',
        name: 'Dialog (Non-Modal)',
        meta: {
          title: 'Dialog (Non-Modal) | Elements | iamkey',
        },
        component: () => import('./views/elements/NonModalDoc.vue'),
        searchterms: 'passive, transactional, acknowledgement, popover',
      },
      {
        path: 'spinner',
        name: 'Spinnner',
        meta: {
          title: 'Spinner | Elements | iamkey',
        },
        component: () => import('./views/elements/SpinnerDoc.vue'),
        searchterms: 'loading',
      },
    ],
  },
  {
    path: '/links',
    name: 'links',
    meta: {
      title: 'Elements | iamkey',
    },
    component: () => import('./views/Elements.vue'),
    children: [
      {
        path: 'text-links',
        name: 'Text Links',
        meta: {
          title: 'Links | Elements | iamkey',
        },
        component: () => import('./views/links/Links.vue'),
        searchterms: 'anchor, prompt, secondary button, primary button, compact',
      },
      {
        path: 'buttons',
        name: 'Buttons',
        meta: {
          title: 'Buttons | Elements | iamkey',
          jira: 'FEG-982',
        },
        component: () => import('./views/links/Buttons.vue'),
        searchterms: 'anchor, prompt, secondary button, primary button, compact',
      },
      {
        path: 'button-group',
        name: 'Button group (alpha)',
        meta: {
          title: 'Button group | Elements | iamkey',
        },
        component: () => import('./views/links/ButtonGroup.vue'),
        searchterms: 'anchor, prompt, secondary button, primary button, compact',
      },
      {
        path: 'action-buttons',
        name: 'Action buttons',
        meta: {
          title: 'Action buttons | Elements | iamkey',
          jira: 'FEG-982',
        },
        component: () => import('./views/links/ActionButtons.vue'),
        searchterms: 'anchor, prompt, secondary button, primary button, compact',
      },
      {
        path: 'compact-buttons',
        name: 'Compact buttons',
        meta: {
          title: 'Compact buttons | Elements | iamkey',
          jira: 'FEG-982',
        },
        component: () => import('./views/links/CompactButtons.vue'),
        searchterms: 'anchor, prompt, secondary button, primary button, compact',
      },
    ],
  },
  {
    /* Form */ path: '/form',
    name: 'Form',
    meta: {
      title: 'Elements | iamkey',
    },
    component: () => import('./views/Elements.vue'),
    children: [
      {
        name: 'form-index',
        path: '',
        component: () => import('./views/elements/Index.vue'),
      },
      {
        path: 'inputs',
        name: 'Form input fields',
        meta: {
          title: 'Form input fields | Elements | iamkey',
        },
        component: () => import('./views/form/FormInputDoc.vue'),
        searchterms: 'label, disabled, prefix, suffix, readonly, masks, helper',
      },
      {
        path: 'select',
        name: 'Selects',
        meta: {
          title: 'Form select field | Elements | iamkey',
        },
        component: () => import('./views/form/Select.vue'),
      },
      {
        path: 'checkbox',
        name: 'Form checkboxes',
        meta: {
          title: 'Checkbox field | Elements | iamkey',
        },
        component: () => import('./views/form/Checkbox.vue'),
      },
      {
        path: 'radio',
        name: 'Form Radio fields',
        meta: {
          title: 'Form Radio fields | Elements | iamkey',
        },
        component: () => import('./views/form/RadioDoc.vue'),
        searchterms: 'selected, card, select, reveal',
      },
      {
        path: 'date',
        name: 'Date and time pickers',
        meta: {
          title: 'Date and time pickers | Elements | iamkey',
        },
        component: () => import('./views/form/Date.vue'),
      },
      {
        path: 'range',
        name: 'Form range fields',
        meta: {
          title: 'Form range fields | Elements | iamkey',
        },
        component: () => import('./views/form/Range.vue'),
      },
      {
        path: 'toggle',
        name: 'Form Toggle buttons (alpha)',
        meta: {
          title: 'Toggle buttons | Elements | iamkey',
        },
        component: () => import('./views/form/Toggle.vue'),
      },
      {
        path: 'file',
        name: 'Form file upload fields (alpha)',
        meta: {
          title: 'Form file upload field | Elements | iamkey',
        },
        component: () => import('./views/form/File.vue'),
      },
      {
        path: 'validation',
        name: 'Form validation',
        meta: {
          title: 'Form validation | Elements | iamkey',
        },
        component: () => import('./views/form/FormValidationDoc.vue'),
        searchterms: 'error, success, message',
      },
      {
        path: 'textarea',
        name: 'Textarea',
        meta: {
          title: 'Textarea | Elements | iamkey',
        },
        component: () => import('./views/form/TextareaDoc.vue'),
        searchterms: 'input, long',
      },
    ],
  },
  {
    /* Dialogs */ path: '/dialogs',
    name: 'Dialogs',
    meta: {
      title: 'Elements | iamkey',
    },
    component: () => import('./views/Elements.vue'),
    children: [
      {
        name: 'dialogs-index',
        path: '',
        component: () => import('./views/elements/Index.vue'),
      },
      {
        path: 'modal',
        name: 'Modal',
        meta: {
          title: 'Modal | Dialogs | iamkey',
        },
        component: () => import('./views/dialogs/ModalDoc.vue'),
        searchterms:
          'focused, direct, helpful, response, notify, passive, transactional, acknowledgement, multi-step, dismissal',
      },
      {
        path: 'multi-step-modal',
        name: 'Multi-step modal',
        meta: {
          title: 'Multi-step Modal | Dialogs | iamkey',
        },
        component: () => import('./views/dialogs/MultiModalDoc.vue'),
        searchterms:
          'focused, direct, helpful, response, notify, passive, transactional, acknowledgement, multi-step, dismissal',
      },
      {
        path: 'popover',
        name: 'Dialog (Popover)',
        meta: {
          title: 'Dialog (Popover) | Dialogs | iamkey',
          jira: 'FEG-981',
        },
        component: () => import('./views/dialogs/PopoverDoc.vue'),
        searchterms: 'passive, transactional, acknowledgement, popover, no top, pointer, tooltip',
      },
      {
        path: 'tooltip',
        name: 'Dialog (Tooltip)',
        meta: {
          title: 'Dialog (Tooltip) | Dialogs | iamkey',
        },
        component: () => import('./views/dialogs/TooltipDoc.vue'),
        searchterms: 'passive, transactional, acknowledgement, popover, no top, pointer, tooltip',
      },
      {
        path: 'video-modal',
        name: 'Video modal',
        meta: {
          title: 'Video modal | Dialogs | iamkey',
        },
        component: () => import('./views/dialogs/VideoModalDoc.vue'),
      },
    ],
  },
  {
    /* standardised */ path: '/standardised',
    name: 'Standardised',
    meta: {
      title: 'Components | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'standardised-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'addresslookup',
        name: 'iamproperty address lookup',
        meta: {
          title: 'Address Lookup | Components | iamkey',
          status: 'alpha',
        },
        component: () => import('./views/standardised/AddressLookupDoc.vue'),
        searchterms: 'postcode',
      },
      {
        path: 'nav',
        name: 'Standardised one platform menu',
        meta: {
          title: 'Standardised one platform menu | Components | iamkey',
          status: 'stable',
          jira: 'FEG-939',
        },
        component: () => import('./views/standardised/NavDoc.vue'),
        searchterms: 'branch, switcher',
      },
    ],
  },
  {
    /* Components */ path: '/components',
    meta: {
      title: 'Components | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'Components',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'accordion',
        name: 'Accordion (alpha)',
        meta: {
          title: 'Accordion | Components | iamkey',
        },
        component: () => import('./views/components/AccordionDoc.vue'),
        searchterms: 'expanded, list',
      },
      {
        path: 'actionbar',
        name: 'Action bar',
        meta: {
          title: 'Action bar | Components | iamkey',
        },
        component: () => import('./views/components/ActionbarDoc.vue'),
        searchterms: 'options, actions, edit, tinymce, editor',
      },
      {
        path: 'applied-filters',
        name: 'Applied Filters (alpha)',
        meta: {
          title: 'Applied Filters | Components | iamkey',
        },
        component: () => import('./views/components/AppliedFiltersDoc.vue'),
      },
      {
        path: 'banner',
        name: 'Banner',
        meta: {
          title: 'Banner | Components | iamkey',
          jira: 'FEG-915',
        },
        component: () => import('./views/components/BannerDoc.vue'),
      },
      {
        path: 'bento-grid',
        name: 'Bento grid',
        meta: {
          title: 'Bento grid | Components | iamkey',
        },
        component: () => import('./views/components/BentoGridDoc.vue'),
      },
      {
        path: 'button',
        name: 'Button',
        meta: {
          title: 'Button | Components | iamkey',
        },
        component: () => import('./views/components/ButtonDoc.vue'),
      },
      {
        path: 'carousel',
        name: 'Carousel',
        meta: {
          title: 'Carousel | Components | iamkey',
          jira: 'FEG-954',
          status: 'qa',
        },
        component: () => import('./views/components/CarouselDoc.vue'),
        searchterms: 'slideshow',
      },
      {
        path: 'calendar',
        name: 'Calendar (alpha)',
        meta: {
          title: 'Calendar | Components | iamkey',
        },
        component: () => import('./views/components/CalendarDoc.vue'),
        searchterms: 'calendar, dat, appointments',
      },
      {
        path: 'charts',
        name: 'Charts',
        meta: {
          title: 'Charts | Components | iamkey',
          status: 'deprecated',
        },
        component: () => import('./views/components/ChartsDoc.vue'),
      },
      {
        path: 'content',
        name: 'Content',
        meta: {
          title: 'Content | Components | iamkey',
          jira: 'FEG-977',
          status: 'dev',
          desc: 'This component is used to load in content from the wordpress rest API.',
        },
        component: () => import('./views/components/ContentDoc.vue'),
        searchterms: 'wordpress',
      },
      {
        path: 'dark-mode-switch',
        name: 'Dark Mode Switch (alpha)',
        meta: {
          title: 'Dark Mode Switch | Components | iamkey',
        },
        component: () => import('./views/components/DarkModeSwitch.vue'),
        searchterms: 'dark mode',
      },
      {
        path: 'filterlist',
        name: 'Filter list (alpha)',
        meta: {
          title: 'Filter list | Components | iamkey',
        },
        component: () => import('./views/components/FilterlistDoc.vue'),
        searchterms: 'reduce, search',
      },
      {
        path: 'header',
        name: 'Header (alpha)',
        meta: {
          title: 'Header | Components | iamkey',
        },
        component: () => import('./views/components/Header.vue'),
        searchterms: 'introduce, banner',
      },
      {
        path: 'map',
        name: 'Map',
        meta: {
          title: 'Map | Components | iamkey',
          alpha: true,
          standalone: true,
        },
        component: () => import('./views/components/MapDoc.vue'),
      },
      {
        path: 'menu',
        name: 'Menu',
        meta: {
          title: 'Menu | Components | iamkey',
          alpha: true,
          standalone: true,
        },
        component: () => import('./views/components/MenuDoc.vue'),
      },
      {
        path: 'multistep',
        name: 'Multi-Step form',
        meta: {
          title: 'Multi-step form | Components | iamkey',
        },
        component: () => import('./views/components/MultiStep.vue'),
      },
      {
        path: 'notefeed',
        name: 'Note feed (alpha)',
        meta: {
          title: 'Note feed | Components | iamkey',
        },
        component: () => import('./views/components/NoteFeedDoc.vue'),
      },
      {
        path: 'rank',
        name: 'Rank',
        meta: {
          title: 'Rank | Components | iamkey',
        },
        component: () => import('./views/components/RankDoc.vue'),
        searchterms: 'rank, ranking, score',
      },
      {
        path: 'pagination',
        name: 'Pagination',
        meta: {
          title: 'Pagination | Components | iamkey',
        },
        component: () => import('./views/components/PaginationDoc.vue'),
        searchterms: 'navigation',
      },
      {
        path: 'snapshot',
        name: 'Snapshot (Deprecation warning)',
        meta: {
          title: 'Snapshot | Components | iamkey',
        },
        component: () => import('./views/components/SnapshotDoc.vue'),
      },
      {
        path: 'split-button',
        name: 'Split Button',
        meta: {
          title: 'Split Button | Components | iamkey',
        },
        component: () => import('./views/components/SplitButtonDoc.vue'),
      },
      {
        path: 'stepper',
        name: 'Stepper (Deprecation warning)',
        meta: {
          title: 'Stepper | Components | iamkey',
        },
        component: () => import('./views/components/StepperDoc.vue'),
      },
      {
        path: 'tabs',
        name: 'Tabs',
        meta: {
          title: 'Tabs | Components | iamkey',
          jira: 'FEG-980',
        },
        component: () => import('./views/components/TabsDoc.vue'),
        searchterms: 'admin panel, ',
      },
      {
        path: 'testimonial',
        name: 'Testimonial (alpha)',
        meta: {
          title: 'Testimonial | Components | iamkey',
        },
        component: () => import('./views/components/TestimonialDoc.vue'),
      },
      {
        path: 'milestone',
        name: 'Milestones',
        meta: {
          title: 'Milestones | Components | iamkey',
        },
        component: () => import('./views/components/MilestonesDoc.vue'),
      },
      {
        path: 'milestone-group',
        name: 'Milestone Group',
        meta: {
          title: 'Milestone Group | Components | iamkey',
        },
        component: () => import('./views/components/MilestoneGroupDoc.vue'),
      },
      {
        path: 'config',
        name: 'Config (alpha)',
        meta: {
          title: 'Config | Components | iamkey',
        },
        component: () => import('./views/components/ConfigDoc.vue'),
      },
      {
        path: 'video',
        name: 'Video (alpha)',
        meta: {
          title: 'Video | Components | iamkey',
        },
        component: () => import('./views/components/VideoDoc.vue'),
      },
      {
        path: 'skeleton',
        name: 'Skeleton (alpha)',
        meta: {
          title: 'Skeleton | Components | iamkey',
        },
        component: () => import('./views/components/SkeletonDoc.vue'),
      },
    ],
  },
  {
    /* Form components */ path: '/form-components',
    name: 'Form components',
    meta: {
      title: 'Form | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'form-components-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'form',
        name: 'Form component',
        meta: {
          title: 'Form component | Components | iamkey',
          jira: 'FEG-986',
          status: 'dev',
        },
        component: () => import('./views/form-components/FormDoc.vue'),
        searchterms: '',
      },
      {
        path: 'addresslookup',
        name: 'Address lookup UI',
        meta: {
          title: 'Address Lookup | Components | iamkey',
        },
        component: () => import('./views/form-components/AddressLookupDoc.vue'),
        searchterms: 'postcode',
      },
      {
        path: 'advanced-select',
        name: 'Advanced select',
        meta: {
          title: 'Advanced Select | Components | iamkey',
        },
        component: () => import('./views/form-components/AdvancedSelectDoc.vue'),
        searchterms: '',
      },
      {
        path: 'file',
        name: 'File upload component',
        meta: {
          title: 'File upload component | Components | iamkey',
        },
        component: () => import('./views/form-components/File.vue'),
      },
      {
        path: 'inline-edit',
        name: 'Inline edit',
        meta: {
          title: 'Inline edit | Components | iamkey',
        },
        component: () => import('./views/form-components/InlineEdit.vue'),
        searchterms: 'form, input, inline',
      },
      {
        path: 'input',
        name: 'Input component',
        meta: {
          title: 'Input | Components | iamkey',
        },
        component: () => import('./views/form-components/Input.vue'),
        searchterms: 'form, input, inline',
      },
      {
        path: 'input-range',
        name: 'Input range',
        meta: {
          title: 'Input range | Components | iamkey',
        },
        component: () => import('./views/form-components/InputRange.vue'),
      },
      {
        path: 'multiselect',
        name: 'Multiselect',
        meta: {
          title: 'Multiselect | Components | iamkey',
          jira: 'FEG-976',
        },
        component: () => import('./views/form-components/Multiselect.vue'),
      },
      {
        path: 'search',
        name: 'Search component',
        meta: {
          title: 'Search | Components | iamkey',
          jira: 'FEG-960',
          status: 'qa',
        },
        component: () => import('./views/form-components/SearchDoc.vue'),
      },
      {
        path: 'slider',
        name: 'Slider',
        meta: {
          title: 'Slider | Components | iamkey',
        },
        component: () => import('./views/form-components/SliderDoc.vue'),
      },
      {
        path: 'word-count',
        name: 'Word Count',
        meta: {
          title: 'Word Count | Components | iamkey',
        },
        component: () => import('./views/form-components/WordCountDoc.vue'),
      },
      {
        path: 'password',
        name: 'Password',
        meta: {
          title: 'Password | Components | iamkey',
        },
        component: () => import('./views/form-components/PasswordDoc.vue'),
      },
      {
        path: 'rating',
        name: 'Rating',
        meta: {
          title: 'Rating | Components | iamkey',
        },
        component: () => import('./views/form-components/RatingDoc.vue'),
      },
      {
        path: 'tag',
        name: 'Tag',
        meta: {
          title: 'Tag | Components | iamkey',
        },
        component: () => import('./views/form-components/TagComponentDoc.vue'),
      },
    ],
  },
  {
    /* Nav */ path: '/nav',
    name: 'Nav',
    meta: {
      title: 'Components | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'nav-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'nav',
        name: 'Navbar',
        meta: {
          title: 'Navbar | Components | iamkey',
          jira: 'FEG-934',
        },
        component: () => import('./views/nav/NavDoc.vue'),
      },
      {
        path: 'nav-secondary',
        name: 'Navbar-secondary',
        meta: {
          title: 'Navbar-secondary | Components | iamkey',
          jira: 'FEG-934',
        },
        component: () => import('./views/nav/NavSecondaryDoc.vue'),
      },
      {
        path: 'nav-mega',
        name: 'Navbar-mega menu',
        meta: {
          title: 'Navbar-mega menu | Components | iamkey',
          jira: 'FEG-934',
        },
        component: () => import('./views/nav/NavMegaDoc.vue'),
      },
      {
        path: 'nav-dual',
        name: 'Navbar-dual',
        meta: {
          title: 'Navbar-dual menu | Components | iamkey',
          jira: 'FEG-934',
        },
        component: () => import('./views/nav/NavDualDoc.vue'),
      },
      {
        path: 'nav-menu',
        name: 'Navbar-menu',
        meta: {
          title: 'Navbar-menu menu | Components | iamkey',
          jira: 'FEG-934',
        },
        component: () => import('./views/nav/NavMenuDoc.vue'),
      },
      {
        path: 'collapsible-side-menu',
        name: 'Collapsible Side Menu',
        meta: {
          title: 'Collapsible Side Menu | Components | iamkey',
        },
        component: () => import('./views/nav/CollapsibleSideMenu.vue'),
        searchterms: 'nav,hidden,expand,menu,admin,settings,sub',
      },
      {
        path: 'branch-selector',
        name: 'Branch selector',
        meta: {
          title: 'Branch selector | Components | iamkey',
          jira: 'FEG-987',
          status: 'stable',
        },
        component: () => import('./views/nav/BranchSelectorDoc.vue'),
        searchterms: 'switch,branch',
      },
    ],
  },
  {
    /* Cards */ path: '/cards',
    name: 'Cards',
    meta: {
      title: 'Cards | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'cards-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'card',
        name: 'Navigational Card',
        meta: {
          jira: 'FEG-948',
          title: 'Navigational Card | Components | iamkey',
          status: 'qa',
        },
        component: () => import('./views/cards/CardDoc.vue'),
      },
      {
        path: 'checkbox-card',
        name: 'Checkbox card',
        meta: {
          title: 'Checkbox Card | Components | iamkey',
        },
        component: () => import('./views/cards/CheckboxCardDoc.vue'),
      },
      {
        path: 'multiaction-card',
        name: 'Multi-action card',
        meta: {
          title: 'Multi-action Card | Components | iamkey',
        },
        component: () => import('./views/cards/MultiActionCardDoc.vue'),
      },
      {
        path: 'filter-card',
        name: 'Filter card',
        meta: {
          title: 'Filter card | Components | iamkey',
        },
        component: () => import('./views/cards/FilterCardDoc.vue'),
      },
      {
        path: 'record-card',
        name: 'Record card',
        meta: {
          title: 'Record card | Components | iamkey',
        },
        component: () => import('./views/cards/RecordCardDoc.vue'),
      },
      {
        path: 'video-card',
        name: 'Video card',
        meta: {
          title: 'Video card | Components | iamkey',
        },
        component: () => import('./views/cards/VideoCardDoc.vue'),
      },
    ],
  },
  {
    /* Tables */ path: '/tables',
    name: 'Tables',
    meta: {
      title: 'Tables | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'tables-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'basic',
        name: 'Basic table',
        meta: {
          title: 'Basic table | Components | iamkey',
          desc: 'Slightly enhanced table with more features than a basic HTML table; including expandable rows, responsive view and pagination.',
        },
        component: () => import('./views/tables/BasicTableDoc.vue'),
      },
      {
        path: 'default',
        name: 'Table component',
        meta: {
          title: 'Table component | Components | iamkey',
          desc: 'A more enhanced table component with all the same features as the basic table, but with support for the actionbar component and more advanced features such as selectable rows and filtering.',
        },
        component: () => import('./views/tables/ExpandedTableDoc.vue'),
      },
      {
        path: 'advanced',
        name: 'Advanced table',
        meta: {
          title: 'Advanced table | Components | iamkey',
          desc: 'Advanced table component with all the same features as the default table and basic table, but with support for inline sorting and filtering.',
        },
        component: () => import('./views/tables/AdvancedTableDoc.vue'),
      },
      {
        path: 'ajax',
        name: 'AJAX table',
        meta: {
          title: 'AJAX table | Components | iamkey',
          desc: 'AJAX table component with all the same features as the advanced table, but with support for loading data from an API endpoint.',
        },
        component: () => import('./views/tables/AjaxTableDoc.vue'),
      },
      {
        path: 'table-customisation',
        name: 'Table customisation',
        meta: {
          title: 'Table customisation | Components | iamkey',
          desc: 'Table customisation options to give further customisation functionality to the user when used the action bar is use in conjunction with expanded/advanced tables.',
        },
        component: () => import('./views/tables/TableCustomisation.vue'),
      },
    ],
  },
  {
    /* Charts */ path: '/charts',
    name: 'Charts',
    meta: {
      title: 'Charts | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'charts-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'barchart',
        name: 'Bar chart',
        meta: {
          title: 'Bar chart | Components | iamkey',
        },
        component: () => import('./views/charts/BarChart.vue'),
      },
      {
        path: 'doughnutchart',
        name: 'Doughnut chart',
        meta: {
          title: 'Doughnut chart | Components | iamkey',
          jira: 'FEG-966',
        },
        component: () => import('./views/charts/DoughnutChart.vue'),
      },
    ],
  },
  {
    /* Notifications */ path: '/notifications',
    name: 'Notifications',
    meta: {
      title: 'Components | iamkey',
    },
    component: () => import('./views/Components.vue'),
    children: [
      {
        name: 'notifications-index',
        path: '',
        component: () => import('./views/components/Index.vue'),
      },
      {
        path: 'system-notifications',
        name: 'System notifications',
        meta: {
          title: 'System notifications | Components | iamkey',
        },
        component: () => import('./views/notifications/SystemNotificationsDoc.vue'),
        searchterms:
          'high urgency, meduim urgency, low urgency, notify, message, toasts, inline notification, alert, transactional modal, acknowledgment, status',
      },
      {
        path: 'alert',
        name: 'System notifications (Alert)',
        meta: {
          title: 'System notifications (Alert) | Components | iamkey',
        },
        component: () => import('./views/notifications/AlertDoc.vue'),
        searchterms: 'high urgency, warning, promotional, calls to action, time-sensitive, critical',
      },
      {
        path: 'toasts',
        name: 'System notifications (Toasts)',
        meta: {
          title: 'System notifications (Toasts) | Components | iamkey',
        },
        component: () => import('./views/notifications/ToastsDoc.vue'),
        searchterms: 'low urgency, confirmation, message, temporary',
      },
      {
        path: 'inline-notification',
        name: 'System notifications (Inline)',
        meta: {
          title: 'System notifications (Inline) | Components | iamkey',
        },
        component: () => import('./views/notifications/InlineDoc.vue'),
        searchterms: 'high urgency, error, form',
      },
    ],
  },
  {
    /* Templates */ path: '/templates',
    name: 'Templates Folder',
    meta: {
      title: 'Templates | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "templates" */ './views/Templates.vue'),
    children: [
      {
        name: 'Templates',
        path: '',
        component: () => import('./views/templates/Index.vue'),
      },
      {
        path: 'form',
        name: 'Form page Template (alpha)',
        meta: {
          title: 'Email Template | Components | iamkey',
        },
        component: () => import('./views/templates/FormDoc.vue'),
      },
      {
        path: 'auth',
        name: 'Auth page Template (alpha)',
        meta: {
          title: 'Auth Template | Components | iamkey',
        },
        component: () => import('./views/templates/AuthDoc.vue'),
      },
      {
        path: 'email',
        name: 'Email Template',
        meta: {
          title: 'Email Template | Components | iamkey',
        },
        component: () => import('./views/templates/EmailDoc.vue'),
      },
      {
        path: 'print',
        name: 'Print Template',
        meta: {
          title: 'Print Template | Components | iamkey',
        },
        component: () => import('./views/templates/PrintDoc.vue'),
      },
      {
        path: 'error-pages',
        name: 'Error page templates',
        meta: {
          title: 'Error page templates | Template | iamkey',
        },
        component: () => import('./views/templates/ErrorDoc.vue'),
      },
    ],
  },
  {
    /* Patterns */ path: '/patterns',
    name: 'Patterns',
    meta: {
      title: 'Patterns | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "patterns" */ './views/Patterns.vue'),
    children: [
      {
        name: 'Patterns & templates',
        path: '',
        component: () => import('./views/patterns/Index.vue'),
      },
      {
        path: 'input-fields',
        name: 'Input fields',
        meta: {
          title: 'Input fields | Components | iamkey',
        },
        component: () => import('./views/patterns/InputsDoc.vue'),
      },
      {
        path: 'loading-states',
        name: 'Loading states',
        meta: {
          title: 'Loading states| Components | iamkey',
        },
        component: () => import('./views/patterns/LoadingDoc.vue'),
      },
      {
        path: 'switching-account',
        name: 'Switching account',
        meta: {
          title: 'Switching account | Components | iamkey',
          jira: 'FEG-991',
          status: 'beta',
        },
        component: () => import('./views/patterns/SwitchingAccountDoc.vue'),
      },
    ],
  },
  {
    /* Apps */ path: '/apps',
    name: 'Apps folder',
    meta: {
      title: 'Apps | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "apps" */ './views/Apps.vue'),
    children: [
      {
        name: 'Apps',
        path: '',
        component: () => import('./views/apps/Index.vue'),
      },
      {
        path: 'insights',
        name: 'Insights',
        meta: {
          title: 'Insights | Components | iamkey',
        },
        component: () => import('./views/apps/Insights.vue'),
      },
    ],
  },
  {
    /* Page types */ path: '/page-types',
    name: 'Page types',
    meta: {
      title: 'Page types | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "page-types" */ './views/PageTypes.vue'),
    children: [
      {
        path: '',
        component: () => import('./views/page-types/Index.vue'),
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        meta: {
          title: 'Dashboard | Page types | iamkey',
        },
        component: () => import('./views/page-types/Dashboard.vue'),
      },
    ],
  },
  {
    path: '/launch',
    name: 'Launch list',
    meta: {
      title: 'Launch list | Components | iamkey',
    },
    component: () => import('./views/LaunchDoc.vue'),
  },
  {
    path: '/audit-results',
    component: () => import('./views/Audit.vue'),
    name: 'Audit',
    meta: {
      title: 'Audit | iamkey',
    },
    searchterms: 'Audit, npm, build, Pull request',
  },
  {
    /* Examples */ path: '/examples',
    name: 'Examples',
    meta: {
      title: 'Examples | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "examples" */ './views/Examples.vue'),
    children: [
      {
        name: 'examples-index',
        path: '',
        component: () => import('./views/examples/Index.vue'),
      },
      {
        path: 'carousel-admin-panel',
        component: () => import('./views/examples/CarouselAdminPanel.vue'),
      },
      /* Tables */
      {
        path: 'actionbar-table',
        component: () => import('./views/examples/tables/TableActionbars.vue'),
      },
      {
        path: 'tables-fixed-columns',
        component: () => import('./views/examples/tables/TableFixedColumns.vue'),
      },
      {
        path: 'basic-table',
        component: () => import('./views/examples/BasicTable.vue'),
      },
      {
        path: 'no-submit-table',
        component: () => import('./views/examples/NoSubmitTableDoc.vue'),
      },
      {
        path: 'submit-table',
        component: () => import('./views/examples/SubmitTableDoc.vue'),
      },
      {
        path: 'ajax-table',
        component: () => import('./views/examples/AjaxTableDoc.vue'),
      },
      {
        path: 'table-highlight',
        component: () => import('./views/examples/HighlightRow.vue'),
      },
      /* Actionbars */
      {
        path: 'tables-actionbars',
        component: () => import('./views/examples/tables/TableActionbars.vue'),
      },
      {
        path: 'actionbar-panel',
        component: () => import('./views/examples/ActionbarPanel.vue'),
      },
      {
        path: 'actionbar-top',
        component: () => import('./views/examples/ActionbarTop.vue'),
      },
      {
        path: 'pagination',
        component: () => import('./views/examples/Pagination.vue'),
      },
      {
        path: 'barcharts',
        component: () => import('./views/examples/BarCharts.vue'),
      },
      {
        path: 'news-promo-cards',
        component: () => import('./views/examples/NewsPromoCards.vue'),
      },
      {
        path: 'logo-carousel',
        component: () => import('./views/examples/LogoCarousel.vue'),
      },
      {
        path: 'stats-carousel',
        component: () => import('./views/examples/StatCarousel.vue'),
      },
      {
        path: 'address',
        name: 'Address',
        component: () => import('./views/examples/address_finder.vue'),
      },
    ],
  },
  {
    /* Standalone */ path: '/standalone',
    name: 'Standalone',
    meta: {
      title: 'Standalone | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "examples" */ './views/Standalone.vue'),
    children: [
      {
        name: 'standalone-index',
        path: '',
        component: () => import('./views/standalone/Index.vue'),
      },
      {
        path: 'hub',
        name: 'iamproperty hub',
        meta: {
          title: 'iamproperty hub | iamkey',
        },
        component: () => import('./views/standalone/eco/Hub.vue'),
      },
      {
        path: 'hub-question',
        name: 'iamproperty hub question',
        meta: {
          title: 'iamproperty hub | iamkey',
        },
        component: () => import('./views/standalone/eco/HubQuestion.vue'),
      },
      {
        path: 'eco-product',
        name: 'iamproperty hub product',
        meta: {
          title: 'iamproperty hub | iamkey',
        },
        component: () => import('./views/standalone/eco/product.vue'),
      },
      {
        path: 'eco-product-standalone',
        name: 'iamproperty hub product standalone',
        meta: {
          title: 'iamproperty hub | iamkey',
        },
        component: () => import('./views/standalone/eco/product-standalone.vue'),
      },
      {
        path: 'navbar',
        name: 'navbar example',
        meta: {
          title: 'Navbar example| iamkey',
        },
        component: () => import('./views/standalone/Navbar.vue'),
      },
      {
        path: 'navbar-secondary',
        name: 'navbar Secondary example',
        meta: {
          title: 'Navbar Secondary example| iamkey',
        },
        component: () => import('./views/standalone/NavbarSecondary.vue'),
      },
      {
        path: 'navbar-mega',
        name: 'navbar Megamenu example',
        meta: {
          title: 'Navbar Megamenu example| iamkey',
        },
        component: () => import('./views/standalone/NavbarMega.vue'),
      },
      {
        path: 'navbar-dual',
        name: 'navbar Dual example',
        meta: {
          title: 'Navbar Dual example| iamkey',
        },
        component: () => import('./views/standalone/NavbarDual.vue'),
      },
      {
        path: 'navbar-menu',
        name: 'navbar Menu example',
        meta: {
          title: 'Navbar Menu example| iamkey',
        },
        component: () => import('./views/standalone/NavbarMenu.vue'),
      },
      {
        path: 'iamsold-homepage',
        name: 'iam sold homepage',
        meta: {
          title: 'iam sold | iamkey',
        },
        component: () => import('./views/standalone/IamsoldHomepage.vue'),
        searchterms: 'iamsold, iam sold',
      },
      {
        path: 'iamsold-admin',
        name: 'iam sold admin',
        meta: {
          title: 'iam sold | iamkey',
        },
        component: () => import('./views/standalone/IamsoldAdmin.vue'),
        searchterms: 'iamsold, iam sold',
      },
      {
        path: 'marketplace',
        name: 'Marketplace',
        meta: {
          title: 'Marketplace | IAM Key',
        },
        component: () => import('./views/standalone/Marketplace.vue'),
        searchterms: 'iamproperty',
      },
      {
        path: 'agent',
        name: 'Agent Platform',
        meta: {
          title: 'Agent Platform | IAM Key',
        },
        component: () => import('./views/standalone/Agent.vue'),
      },
      {
        path: 'print',
        name: 'Print',
        meta: {
          title: 'Print | iamkey',
        },
        component: () => import('./views/standalone/PrintExample.vue'),
      },
      {
        path: 'print-single',
        name: 'Single page Print',
        meta: {
          title: 'Single page Print | iamkey',
        },
        component: () => import('./views/standalone/PrintExampleSingle.vue'),
      },
      {
        path: 'agent-dashboard',
        name: 'Agent dashboard',
        meta: {
          title: 'Agent dashboard | iamkey',
        },
        component: () => import('./views/standalone/AgentDashboard.vue'),
        searchterms: 'movebutler',
      },
      {
        path: 'openview',
        name: 'Openview homepage',
        meta: {
          title: 'Openview homepage | iamkey',
        },
        component: () => import('./views/standalone/Openview.vue'),
      },
      {
        path: 'compliance-dashboard',
        name: 'Compliance dashboard',
        meta: {
          title: 'Compliance dashboard | iamkey',
        },
        component: () => import('./views/standalone/ComplianceDashboard.vue'),
        searchterms: 'iamsold, iam sold',
      },
      {
        path: 'collapsible-side-menu-default',
        name: 'Collapsible Side Menu default example',
        meta: {
          title: 'Collapsible Side Menu default example | iamkey',
        },
        component: () => import('./views/standalone/CollapsibleSideMenuDefault.vue'),
      },
      {
        path: 'collapsible-side-menu-inline',
        name: 'Collapsible Side Menu inline example',
        meta: {
          title: 'Collapsible Side Menu inline example | iamkey',
        },
        component: () => import('./views/standalone/CollapsibleSideMenuInline.vue'),
      },
      {
        path: 'collapsible-side-menu-disableCollapse',
        name: 'Collapsible Side Menu disable collapse example',
        meta: {
          title: 'Collapsible Side Menu disable collapse example | iamkey',
        },
        component: () => import('./views/standalone/CollapsibleSideMenuDisableCollapse.vue'),
      },
      {
        path: 'crm-mb',
        name: 'CRM - MB',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Index.vue'),
      },
      {
        path: 'crm-mb/page2',
        name: 'CRM - MB 2',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Page2.vue'),
      },
      {
        path: 'crm-mb/page3',
        name: 'CRM - MB 3',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Page3.vue'),
      },
      {
        path: 'crm-mb/page4',
        name: 'CRM - MB 4',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Page4.vue'),
      },
      {
        path: 'crm-mb/page5',
        name: 'CRM - MB 5',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Page5.vue'),
      },
      {
        path: 'crm-mb/page6',
        name: 'CRM - MB 6',
        meta: {
          title: 'CRM to MB example | iamkey',
        },
        component: () => import('./views/standalone/crm-mb/Page6.vue'),
      },
      {
        path: 'crm-ias',
        name: 'CRM - IAS',
        meta: {
          title: 'CRM to IAS example | iamkey',
        },
        component: () => import('./views/standalone/crm-ias/Index.vue'),
      },
      {
        path: 'crm-ias/page2',
        name: 'CRM - IAS 2',
        meta: {
          title: 'CRM to IAS example | iamkey',
        },
        component: () => import('./views/standalone/crm-ias/Page2.vue'),
      },
      {
        path: 'iamproperty',
        name: 'iamproperty dashboard',
        meta: {
          title: 'iamproperty dashboard | iamkey',
        },
        component: () => import('./views/standalone/Iamproperty.vue'),
      },
      {
        path: 'signin',
        name: 'Sign in',
        meta: {
          title: 'Sign in | iamkey',
        },
        component: () => import('./views/standalone/Signin.vue'),
      },
      {
        path: 'informationRequests',
        name: 'Information requests table',
        meta: {
          title: 'Information requests table | iamkey',
        },
        component: () => import('./views/standalone/InformationRequests.vue'),
      },
      {
        path: 'inspections',
        name: 'Inspections',
        meta: {
          title: 'Inspections | iamkey',
        },
        component: () => import('./views/standalone/Inspections.vue'),
      },
      {
        path: 'competitor-analysis',
        name: 'Competitor analysis',
        meta: {
          title: 'Competitor analysis | iamkey',
        },
        component: () => import('./views/standalone/competitor-analysis.vue'),
      },
      {
        path: 'refer-to-standalone',
        name: 'Movebutler refer to standalone conveyancing',
        meta: {
          title: 'Movebutler refer to standalone conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/refer.vue'),
      },
      {
        path: 'form-to-standalone',
        name: 'Movebutler refer form',
        meta: {
          title: 'Movebutler refer form to standalone conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/form.vue'),
      },
      {
        path: 'successfull-to-standalone',
        name: 'Movebutler successfull refer form',
        meta: {
          title: 'Movebutler successfull refer form to standalone conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/successfull.vue'),
      },
      {
        path: 'premium-conveyancing',
        name: 'Premium conveyancing dashboard',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/index.vue'),
      },
      {
        path: 'premium-conveyancing/case',
        name: 'Premium conveyancing case',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/case.vue'),
      },
      {
        path: 'premium-conveyancing/quote',
        name: 'Premium conveyancing quote',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/quote.vue'),
      },
      {
        path: 'premium-conveyancing/details',
        name: 'Premium conveyancing quote details',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/details.vue'),
      },
      {
        path: 'premium-conveyancing/instruct',
        name: 'Premium conveyancing instruct',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/instruct.vue'),
      },
      {
        path: 'premium-conveyancing/bespoke',
        name: 'Premium conveyancing bespoke',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/bespoke.vue'),
      },

      {
        path: 'premium-conveyancing/add-opportunity',
        name: 'Premium conveyancing Add-opportunity',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/add.vue'),
      },
      {
        path: 'premium-conveyancing/add-opportunity/client',
        name: 'Premium conveyancing Add-opportunity client',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/client.vue'),
      },
      {
        path: 'premium-conveyancing/add-opportunity/agency',
        name: 'Premium conveyancing Add-opportunity agency',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/agency.vue'),
      },
      {
        path: 'premium-conveyancing/add-client',
        name: 'Premium conveyancing Add client',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/add-client.vue'),
      },
      {
        path: 'premium-conveyancing/add-onward',
        name: 'Premium conveyancing Add onward purchase',
        meta: {
          title: 'Premium conveyancing | iamkey',
        },
        component: () => import('./views/standalone/pc/add-onward.vue'),
      },
      {
        path: 'switch-account',
        name: 'Switch account',
        meta: {
          title: 'Switch account | iamkey',
        },
        component: () => import('./views/standalone/SwitchAccount.vue'),
      },
      {
        path: 'account-switched',
        name: 'Account switched',
        meta: {
          title: 'Account switched | iamkey',
        },
        component: () => import('./views/standalone/AccountSwitched.vue'),
      },
      {
        path: 'table-data',
        name: 'Table performance comparison',
        meta: { title: 'Table performance comparison | iamkey' },
        component: () => import('./views/standalone/TableData.vue'),
      },
      {
        path: 'movebutler',
        name: 'movebutler',
        meta: {
          title: 'Standalone | iamkey',
        },
        // route level code-splitting
        // this generates a separate chunk (about.[hash].js) for this route
        // which is lazy-loaded when the route is visited.
        component: () => import(/* webpackChunkName: "examples" */ './views/standalone/movebutler/index.vue'),
        children: [
          {
            path: '',
            name: 'movebutler homepage',
            meta: {
              title: 'Premium conveyancing | iamkey',
            },
            component: () => import(/* webpackChunkName: "examples" */ './views/standalone/movebutler/Movebutler.vue'),
          },
          {
            path: 'refer-pc',
            name: 'Movebutler refer pc',
            meta: {
              title: 'Premium conveyancing | iamkey',
            },
            component: () => import('./views/standalone/movebutler/refer-pc/default.vue'),
          },
          {
            path: 'refer-pc-loading',
            name: 'Movebutler refer pc - loading',
            meta: {
              title: 'Premium conveyancing | iamkey',
            },
            component: () => import('./views/standalone/movebutler/refer-pc/loading.vue'),
          },
          {
            path: 'refer-pc-no-alerts',
            name: 'Movebutler refer pc - no alerts',
            meta: {
              title: 'Premium conveyancing | iamkey',
            },
            component: () => import('./views/standalone/movebutler/refer-pc/no-alerts.vue'),
          },
          {
            path: 'transaction-overview',
            name: 'Transaction overview',
            meta: {
              title: 'Premium conveyancing | iamkey',
            },
            component: () => import('./views/standalone/movebutler/transaction-overview.vue'),
          },
        ],
      },
      {
        path: 'crm',
        name: 'CRM',
        meta: {
          title: 'CRM | iamkey',
        },
        // route level code-splitting
        // this generates a separate chunk (about.[hash].js) for this route
        // which is lazy-loaded when the route is visited.
        component: () => import(/* webpackChunkName: "examples" */ './views/standalone/crm/index.vue'),
        children: [
          {
            path: '',
            name: 'My day (CRM homepage)',
            meta: {
              title: 'My Day | iamkey',
            },
            component: () => import(/* webpackChunkName: "examples" */ './views/standalone/crm/myday.vue'),
          },
        ],
      },
    ],
  },
  {
    /* Prototypes */ path: '/prototypes',
    name: 'Prototypes',
    meta: {
      title: 'Prototypes | iamkey',
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "prototypes" */ './views/Prototypes.vue'),
    children: [
      {
        name: 'Prototypes-index',
        path: '',
        component: () => import('./views/prototypes/Index.vue'),
      },
      {
        name: 'One platform hub',
        path: 'one-platform-hub',
        component: () => import('./views/prototypes/one-platform-hub/index.vue'),
      },
      {
        name: 'One platform hub insight',
        path: 'one-platform-hub/:insight',
        component: () => import('./views/prototypes/one-platform-hub/insight.vue'),
      },
      {
        name: 'Product with one platform nav',
        path: 'one-platform-nav',
        component: () => import('./views/prototypes/one-platform-hub/product.vue'),
      },
      {
        path: 'valpal',
        component: () => import('./views/prototypes/valpal/Layout.vue'),
        children: [
          {
            path: '',
            name: 'Val pal Dashboard',
            meta: { title: 'ValPal Dashboard | iamkey' },
            component: () => import('./views/prototypes/valpal/Index.vue'),
          },
          {
            path: 'lead-engagement',
            name: 'ValPal Lead engagement',
            meta: { title: 'Lead engagement | ValPal' },
            component: () => import('./views/prototypes/valpal/LeadEngagement.vue'),
          },
          {
            path: 'leads',
            name: 'ValPal Leads',
            meta: { title: 'Leads | ValPal' },
            component: () => import('./views/prototypes/valpal/Leads.vue'),
          },
          {
            path: 'callbacks',
            name: 'ValPal Callbacks',
            meta: { title: 'Callbacks | ValPal' },
            component: () => import('./views/prototypes/valpal/Callbacks.vue'),
          },
          {
            path: 'campaigns',
            name: 'ValPal Campaigns',
            meta: { title: 'Campaigns | ValPal' },
            component: () => import('./views/prototypes/valpal/Campaigns.vue'),
          },
          {
            path: 'portal-enquiries',
            name: 'ValPal Portal Enquiries',
            meta: { title: 'Portal Enquiries | ValPal' },
            component: () => import('./views/prototypes/valpal/PortalEnquiries.vue'),
          },
          {
            path: 'revenue',
            name: 'ValPal Revenue',
            meta: { title: 'Revenue | ValPal' },
            component: () => import('./views/prototypes/valpal/Revenue.vue'),
          },
          {
            path: 'analytics',
            name: 'ValPal Analytics',
            meta: { title: 'Analytics | ValPal' },
            component: () => import('./views/prototypes/valpal/Analytics.vue'),
          },
          {
            path: 'calendar',
            name: 'ValPal Calendar',
            meta: { title: 'Calendar | ValPal' },
            component: () => import('./views/prototypes/valpal/Calendar.vue'),
          },
          {
            path: 'notifications',
            name: 'ValPal Notifications',
            meta: { title: 'Notifications | ValPal' },
            component: () => import('./views/prototypes/valpal/Notifications.vue'),
          },
          {
            path: 'agency-settings',
            name: 'ValPal Agency settings',
            meta: { title: 'Agency settings | ValPal' },
            component: () => import('./views/prototypes/valpal/AgencySettings.vue'),
          },
          {
            path: 'control-panel',
            name: 'ValPal Control panel',
            meta: { title: 'Control panel | ValPal' },
            component: () => import('./views/prototypes/valpal/ControlPanel.vue'),
          },
          {
            path: 'contact-us',
            name: 'ValPal Contact us',
            meta: { title: 'Contact us | ValPal' },
            component: () => import('./views/prototypes/valpal/ContactUs.vue'),
          },
        ],
      },
    ],
  },

  {
    path: '/data-layer',
    component: () => import('./views/DataLayer.vue'),
    name: 'Data layer',
    meta: {
      title: 'Data Layer | iamkey',
    },
    searchterms: 'Analytics, tracking',
  },
  {
    path: '/browser-support',
    component: () => import('./views/BrowserSupport.vue'),
    name: 'Browser support',
    meta: {
      title: 'Browser Support | iamkey',
    },
    searchterms: 'browser support, compatibility, testing',
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('./views/PageNotFound.vue'),
  },
];

export default routes;

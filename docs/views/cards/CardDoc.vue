<script setup>
  import Card from '@/components/Card/Card.vue';

  import Integration from '../Integration.vue';
  import Versions from '../Versions.vue';

  import DSHeader from '../DSHeader.vue';
  import headerImg from '../../img/cards-header.png';
  import cardImg from '../../img/cardImg.png';
  import cardModes from '../../img/cardModes.png';

  import cardArticleImg from '../../img/card-article-anatomy.png';
</script>
<template>
  <main>
    <DSHeader :image="headerImg" section="components">
      <h1>Cards</h1>
    </DSHeader>

    <h2>Navigational Cards</h2>
    <p class="lead">
      Navigational cards can be used to direct the user to another page or modal. All will apply a drop shadow with a
      default colour of HEX #000000, 6px Y-axis and 12px blur with an opacity of 15% as default unless specified
      otherwise, this should have the ability to be removed if needed.
    </p>

    <h2>Header card</h2>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/client-onbaording">
            <Card>Client onboarding</Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <a href="/client-onbaording" class="hover">
            <Card>Client onboarding</Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <a href="/client-onbaording" class="active">
            <Card>Client onboarding</Card>
          </a>
        </div>
      </div>
    </div>

    <h3>Header card with description</h3>
    <p>This is a variation of the Header card which includes the addition body copy description.</p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/client-onbaording">
            <Card>
              Client onboarding
              <span>Action Client due diligence checks and view information</span>
            </Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <a href="/client-onbaording" class="hover">
            <Card>Client onboarding <span>Action Client due diligence checks and view information</span></Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <a href="/client-onbaording" class="active">
            <Card> Client onboarding <span>Action Client due diligence checks and view information</span> </Card>
          </a>
        </div>
      </div>
    </div>

    <h3>Status card</h3>
    <p>This is a variation of the header card which includes a status colour block on the left of the card.</p>
    <p>
      The status card is used to signify task/items which are not started, in progress, incomplete or complete and the
      colour block to the left will reflect the relevant task status (please see colours style guide for status
      colours).
    </p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/client-onbaording">
            <Card class="colour-danger"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <a href="/client-onbaording" class="hover">
            <Card class="colour-danger"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <a href="/client-onbaording" class="active">
            <Card class="colour-danger"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>
      </div>
    </div>

    <h3>Feature card with description</h3>
    <p>
      The feature card is a variation of the header card which includes the ability to added an image or SVG to the top
      of the card. This is a useful card for pointing users to features, articles or any larger item which would benefit
      From a greater visual prominance.
    </p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/client-onbaording">
            <Card :data-image="cardImg"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <a href="/client-onbaording" class="hover">
            <Card :data-image="cardImg"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <a href="/client-onbaording" class="active">
            <Card :data-image="cardImg"
              >Financial preparation <span>Here would be the top level description of the task</span></Card
            >
          </a>
        </div>
      </div>
    </div>
    <h3>Text card with SVG</h3>
    <p>This is a variation of the Header card which includes the addition of an SVG illustration.</p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/client-onbaording">
            <Card data-illustration="/svg/illustrations/table.svg">Client onboarding</Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <a href="/client-onbaording" class="hover">
            <Card data-illustration="/svg/illustrations/table.svg">Client onboarding</Card>
          </a>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <a href="/client-onbaording" class="active">
            <Card data-illustration="/svg/illustrations/table.svg">Client onboarding</Card>
          </a>
        </div>
      </div>
    </div>
    <!--
    <h3>Header card with icon</h3>
    <p>This is a variation of the Header card which includes the addition of an icon.</p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">With Icon</span>
          <a href="/client-onbaording">
            <Card>
              <i class="fa fa-home"></i>
              Lorem Ipsum
            </Card>
          </a>
        </div>
        <div class="col">
          <span class="pb-3 d-block text-uppercase">With Icon</span>
          <a href="/client-onbaording" class="hover">
            <Card>
              <i class="fa fa-home"></i>
              Lorem Ipsum
            </Card>
          </a>
        </div>
        <div class="col">
          <span class="pb-3 d-block text-uppercase">With Icon</span>
          <a href="/client-onbaording">
            <Card class="active">
              <i class="fa fa-home"></i>
              Lorem Ipsum
            </Card>
          </a>
        </div>
      </div>
    </div>
-->

    <!--

    <h3>Header card with counter and secondary action</h3>
    <p>This is a variation of the Header card which includes the addition of a counter and a secondary action.</p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-3 row-cols-md-3 mb-4 pe-none">
        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Default State</span>

          <Card class="card--secondary" data-total="99"
            >Properties <a href="/test" slot="primary-action">Properties page</a>
            <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
          >
        </div>

        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
          <button class="hover">
            <Card class="card--secondary" data-total="99"
              >Properties <a href="/test" slot="primary-action">Properties page</a>
              <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </button>
        </div>

        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <button class="active">
            <Card class="card--secondary" data-total="99"
              >Properties<a href="/test" slot="primary-action">Properties page</a>
              <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </button>
        </div>

        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Secondary action hover/focus</span>
          <button>
            <Card class="card--secondary" data-total="99"
              >Properties<a href="/test" slot="primary-action">Properties page</a>
              <button class="hover btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </button>
        </div>
      </div>
    </div>

    <h3>Header card with icon and secondary action</h3>
    <p>This is a variation of the Header card which includes the addition of aa icon and a secondary action.</p>

    <div class="container visualtest">
      <div class="row row-cols-1 row-cols-sm-3 row-cols-md-3 mb-4 pe-none">
        <div class="col">
          <span class="pb-3 d-block text-uppercase">Default State</span>
          <a href="/">
            <Card class="card--secondary"
              >Properties <i class="fa fa-key" slot="total-icon"></i
              ><a href="/test" slot="primary-action">Properties page</a>
              <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </a>
        </div>
        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Hover/focus State </span>
          <button class="hover">
            <Card class="card--secondary"
              >Properties <i class="fa fa-key" slot="total-icon"></i
              ><a href="/test" slot="primary-action">Properties page</a>
              <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </button>
        </div>
        <div class="col pe-none">
          <span class="pb-3 d-block text-uppercase">Active State</span>
          <button class="active">
            <Card class="card--secondary"
              >Properties <i class="fa fa-key" slot="total-icon"></i
              ><a href="/test" slot="primary-action">Properties page</a>
              <button class="btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </button>
        </div>

        <div class="col">
          <span class="pb-3 d-block text-uppercase">Secondary action hover/focus</span>
          <a href="/">
            <Card class="card--secondary secondary-hover"
              >Properties <i class="fa fa-key" slot="total-icon"></i
              ><a href="/test" slot="primary-action">Properties page</a>
              <button class="hover btn btn-compact btn-secondary fa-plus" slot="secondary">Add property</button></Card
            >
          </a>
        </div>
      </div>
    </div>
-->

    <h3>Feature article card</h3>
    <p>This is a card used within products to primarily used to showcase articles within the iamproperty product.</p>

    <div class="container visualtest">
      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Default State</span>
        <a href="/client-onbaording">
          <Card :data-image="cardImg" class="card--article"
            >Take control of your transactions
            <span>Lorem ipsum dolor sit amet, co nsectetur adipiscing elit, sed o eiusmod tempor incididunt.</span
            ><span class="duration" slot="footer">6 mins</span><span class="badge" slot="badges">New</span></Card
          >
        </a>
      </div>

      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Hover/focus State</span>
        <a href="/client-onbaording" class="hover">
          <Card :data-image="cardImg" class="card--article"
            >Take control of your transactions
            <span>Lorem ipsum dolor sit amet, co nsectetur adipiscing elit, sed o eiusmod tempor incididunt.</span
            ><span class="duration" slot="footer">6 mins</span></Card
          >
        </a>
      </div>

      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Active State</span>
        <a href="/client-onbaording" class="active">
          <Card :data-image="cardImg" class="card--article"
            >Take control of your transactions
            <span>Lorem ipsum dolor sit amet, co nsectetur adipiscing elit, sed o eiusmod tempor incididunt.</span
            ><span class="duration" slot="footer">6 mins</span></Card
          >
        </a>
      </div>
    </div>

    <h3>Anatomy</h3>

    <img :src="cardArticleImg" alt="Card anatomy diagram" class="mb-4 mt-2" />

    <ul class="mb-4">
      <li>Image window</li>
      <li>Article header text</li>
      <li>Description (optional)</li>
      <li>Read time and icon (optional)</li>
    </ul>

    <h3>Variant examples</h3>

    <div class="container visualtest">
      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Card with header text</span>
        <a href="/client-onbaording">
          <Card :data-image="cardImg" class="card--article">Take control of your transactions</Card>
        </a>
      </div>

      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Addition of read time</span>
        <a href="/client-onbaording">
          <Card :data-image="cardImg" class="card--article"
            >Take control of your transactions <span class="duration" slot="footer">6 mins</span></Card
          >
        </a>
      </div>

      <div class="col-start-auto col-span-2">
        <span class="pb-3 d-block text-uppercase">Addition of description</span>
        <a href="/client-onbaording">
          <Card :data-image="cardImg" class="card--article"
            >Take control of your transactions
            <span>Lorem ipsum dolor sit amet, co nsectetur adipiscing elit, sed o eiusmod tempor incididunt.</span
            ><span class="duration" slot="footer">6 mins</span></Card
          >
        </a>
      </div>
    </div>

    <div class="container">
      <h2>Mode examples</h2>
      <p>This is an example of how cards can be displayed across light mode, dark mode, and high contrast mode</p>
      <img :src="cardModes" alt="" class="mb-4" />
    </div>

    <Integration component="card" componentName="iam-card">
      <template #details>
        <p>
          For a card with a single destination, wrap it in a link. For a card with separate controls, put the main link
          in <code>slot="primary-action"</code> and use <code>secondary</code> or <code>btns</code>
          for the other actions. Give each link and button a clear accessible name.
        </p>
      </template>
      <template #web-component>
        <pre><code>{{ `<a href="/client-onboarding">
  <iam-card data-image="/images/client-onboarding.jpg">
    Client onboarding
    <span>Collect client details and track onboarding progress.</span>
  </iam-card>
</a>` }}</code></pre>
      </template>
      <template #vue-component>
        <pre><code>{{ `<script setup>
import Card from '@/components/Card/Card.vue';
</script>

<template>
  <Card data-total="99">
    Properties
    <a href="/properties" slot="primary-action">View properties</a>
    <a href="/properties/new" slot="secondary"
       class="btn btn-compact btn-secondary fa-plus" title="Add property">
      Add property
    </a>
  </Card>
</template>` }}</code></pre>
      </template>

      <template #slots>
        <table>
          <thead>
            <tr>
              <th>Slot</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Default (body)</th>
              <td>Card title and optional supporting text.</td>
            </tr>
            <tr>
              <th>head</th>
              <td>Custom header content. Use this for an image that needs meaningful alternative text.</td>
            </tr>
            <tr>
              <th>badges</th>
              <td>One or more badges near the top of the card.</td>
            </tr>
            <tr>
              <th>checkbox</th>
              <td>A labelled checkbox for selecting the card.</td>
            </tr>
            <tr>
              <th>total-icon</th>
              <td>An icon beneath the body content when <code>data-total</code> is omitted.</td>
            </tr>
            <tr>
              <th>details</th>
              <td>Additional content between the body and footer.</td>
            </tr>
            <tr>
              <th>footer</th>
              <td>Supplementary content at the bottom of the card.</td>
            </tr>
            <tr>
              <th>primary-action</th>
              <td>A link or button that covers the card and provides its main action.</td>
            </tr>
            <tr>
              <th>secondary</th>
              <td>A separate visible action in the top-right corner.</td>
            </tr>
            <tr>
              <th>btns</th>
              <td>Links or buttons in the card's further actions menu.</td>
            </tr>
            <tr>
              <th>link</th>
              <td>A full-card link overlay. Choose one overlay per card.</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template #vars>
        <table>
          <thead>
            <tr>
              <th>Var</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>--card-left-padding</th>
              <td>Sets the left padding of the body, badges and footer.</td>
            </tr>
            <tr>
              <th>--card-right-padding</th>
              <td>Sets the right padding of the body, badges and footer.</td>
            </tr>
            <tr>
              <th>--card-head-height</th>
              <td>Sets the minimum header height when it contains an image.</td>
            </tr>
            <tr>
              <th>--card-border-radius</th>
              <td>Sets the card's corner radius.</td>
            </tr>
            <tr>
              <th>--card-box-shadow</th>
              <td>Sets the card shadow. Use <code>none</code> to remove it.</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template #dispatched-events>
        <table>
          <thead>
            <tr>
              <th>Event</th>
              <th>When it fires</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><code>select-card</code></th>
              <td>The card's checkbox becomes checked.</td>
              <td><code>Card value</code> and <code>input name</code>.</td>
            </tr>
            <tr>
              <th scope="row"><code>unselect-card</code></th>
              <td>The card's checkbox becomes unchecked.</td>
              <td><code>Card value</code> and <code>input name</code>.</td>
            </tr>
            <tr>
              <th scope="row"><code>secondary-button-clicked</code></th>
              <td>The element in the <code>secondary</code> slot is clicked.</td>
              <td><code>Title</code> contains its <code>title</code> attribute or <code>null</code>.</td>
            </tr>
            <tr>
              <th scope="row"><code>action-button-clicked</code></th>
              <td>A link or button in the <code>btns</code> slot is clicked.</td>
              <td><code>Title</code> contains its <code>title</code> attribute or <code>null</code>.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Listen on the card element. These events are dispatched directly on it. <code>input name</code> is
          <code>null</code> for an unnamed checkbox.
        </p>
      </template>
    </Integration>
    <Versions pdf="/pdfs/navigational-card.pdf" jira="FEG-948">
      <table>
        <thead>
          <tr>
            <th>Version Control</th>
            <th>Date</th>
            <th>Notable updates</th>
          </tr>
        </thead>
        <tbody class="text-body">
          <tr>
            <td>V3</td>
            <td>05.05.2025</td>
            <td>Inclusion of a articles card</td>
          </tr>
          <tr>
            <td>V1 added</td>
            <td>28.03.2024</td>
            <td>N/A</td>
          </tr>
        </tbody>
      </table>
    </Versions>
  </main>
</template>

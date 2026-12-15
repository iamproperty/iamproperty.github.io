<script setup lang="ts">
import Nav from '@/components/Nav/Nav.vue';
import STDNav from '@/components/STDNav/STDNav.vue';
import BranchSelector from '@/components/BranchSelector/BranchSelector.vue';
</script>
<template>
  <nav>
    <Nav data-account-btn-title="My account" class="nav--sticky nav--dual nav--btn-compact">
      <a href="/" class="brand brand--property" slot="logo">
        <svg>
          <title>iam key</title>
          <use xlink:href="/svg/logo.svg#logo-property"></use>
        </svg>
      </a>

      <router-link to="/prototypes/valpal">Dashboard</router-link>
      <router-link to="/prototypes/valpal/lead-engagement">Lead Engagement</router-link>
      <router-link to="/prototypes/valpal/leads">Leads</router-link>
      <router-link to="/prototypes/valpal/callbacks">Callbacks</router-link>
      <router-link to="/prototypes/valpal/campaigns">Campaigns</router-link>
      <router-link to="/prototypes/valpal/portal-enquiries">Portal Enquiries</router-link>
      <router-link to="/prototypes/valpal/revenue">Revenue</router-link>
      <router-link to="/prototypes/valpal/analytics">Analytics</router-link>

      <router-link to="/prototypes/valpal/calendar" class="btn btn-secondary btn-compact fa-calendar" slot="dual">Calendar</router-link>
      <router-link to="/prototypes/valpal/notifications" class="btn btn-secondary btn-compact fa-bell" slot="dual">Notifications</router-link>


      <span class="mt-4 title h3" slot="account">John Jones</span>
      <BranchSelector data-indicator="3" slot="account">
        <label>
          <input type="checkbox" name="branch" value="gosforth" />
          Gosforth Agent & Co
        </label>
        <label>
          <input type="checkbox" name="branch" value="heaton" />
          Heaton Agent & Co
        </label>
        <label>
          <input type="checkbox" name="branch" value="newcastle" />
          Newcastle Agent & Co
        </label>
      </BranchSelector>

      <router-link to="/prototypes/valpal/agency-settings" slot="account">Agency settings</router-link>
      <router-link to="/prototypes/valpal/control-panel" slot="account">Control panel</router-link>
      <router-link to="/prototypes/valpal/contact-us" slot="account">Contact us</router-link>

      <STDNav slot="secondary" data-sso-subject="2692b2f4-f051-70e3-d71e-15a7dffc3f29" data-product="valpal"></STDNav>
    </Nav>
  </nav>
</template>

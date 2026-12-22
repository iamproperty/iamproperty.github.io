<script setup lang="ts">
  import { ref } from 'vue';
  import Search from '@/components/Search/Search.vue';
  import Modal from '@/components/Modal/Modal.vue';

  const contactModal = ref();
  const contactInput = ref();
  const contactTitle = ref('');
  const contactEmail = ref('');
  const contactPhone = ref('');
  const contactPhoneSafe = ref('');
  const dialogElement = ref();

  const openContact = (event: Event): void => {


    const target = event.target as EventTarget | null;
    if (target instanceof HTMLOptionElement) {

      contactTitle.value = target.value;
      contactEmail.value = target.dataset.email ?? '';
      contactPhone.value = target.dataset.phone ?? '';
      contactPhoneSafe.value = target.dataset.phone?.replace(/ /g, '') ?? '';
      contactModal.value.showModal();

      setTimeout(() => {

        target.classList.remove('active');
        contactInput.value.value = '';
        contactInput.value?.removeAttribute('data-value');
        contactInput.value?.setAttribute('placeholder', 'Search iamproperty contact book');

        dialogElement.value.querySelectorAll('.active, .js-hide').forEach(element => {
          element.classList.remove('active', 'js-hide');
        });
      }, 200);
    }
  };
</script>

<template>
  <label for="contact-search" class="mw-100 mb-4 reset-colours"
    ><span class="visually-hidden">Search contacts</span>
    <Search class="search--stylised search--sm" data-icon="fa-solid fa-address-book">
      <span class="visually-hidden">Search iamproperty contact book</span>
      <input
        ref="contactInput"
        type="text"
        name="contact-search"
        autocomplete="off"
        aria-autocomplete="none"
        list="contacts"
        class="input--sm box-shadow w-100 mw-100"
        placeholder="Search iamproperty contact book"
      />
      <datalist id="contacts" ref="dialogElement">
        <details>
          <summary><i class="fa-solid fa-users me-1"></i>Contacts</summary>
          <option
            value="Auction Specialist team"
            data-phone="0191 234 5678"
            data-email="auction@iamproperty.com"
            @click="openContact"
          ></option>
          <option
            value="Auction Specialist team"
            data-phone="0191 234 5678"
            data-email="auction@iamproperty.com"
            @click="openContact"
          ></option>
        </details>
        <details>
          <summary><i class="fa-solid fa-users me-1"></i>Movebutler compliance team</summary>
          <option
            value="Movebutler compliance team"
            data-phone="0191 234 5678"
            data-email="auction@iamproperty.com"
            @click="openContact"
          ></option>
        </details>
      </datalist>
    </Search>
  </label>

  <dialog id="modal-contact" ref="contactModal" data-type="modal" class="modal--sm">
    <Modal>
      <span class="h3">{{ contactTitle }}</span>
      <p>
        <strong>Phone:</strong> <a :href="`tel:${contactPhoneSafe}`" target="_blank">{{ contactPhone }}</a>
      </p>
      <p>
        <strong>Email:</strong> <a :href="`mailto:${contactEmail}`" target="_blank">{{ contactEmail }}</a>
      </p>
      <button type="button" class="btn btn--primary" @click="contactModal.close()">Close</button>
    </Modal>
  </dialog>
</template>

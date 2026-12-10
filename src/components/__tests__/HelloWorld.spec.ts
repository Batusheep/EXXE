import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomePage from '../HomePage.vue'

describe('HomePage', () => {
  it('renders the EXXE showcase and switches slides', async () => {
    const wrapper = mount(HomePage)
    expect(wrapper.text()).toContain('Красота начинается с заботы о себе')
    await wrapper.get('button[aria-label="Слайд 2"]').trigger('click')
    expect(wrapper.text()).toContain('Время, которое принадлежит только вам')
    expect(wrapper.findAll('.product-card')).toHaveLength(3)
  })
})

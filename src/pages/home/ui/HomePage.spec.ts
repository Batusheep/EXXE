import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { HomePage } from '@/pages/home'

describe('HomePage', () => {
  it('renders the EXXE showcase with only the first hero text', () => {
    const wrapper = mount(HomePage)
    expect(wrapper.text()).toContain('Красота начинается с заботы о себе')
    expect(wrapper.find('.slide-controls').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Время, которое принадлежит только вам')
    expect(wrapper.text()).not.toContain('Ваша красота — в ваших привычках')
    expect(wrapper.findAll('.product-card')).toHaveLength(3)
  })
})

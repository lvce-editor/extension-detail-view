import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getSecurityValueVirtualDom } from '../src/parts/GetSecurityValueVirtualDom/GetSecurityValueVirtualDom.ts'
import { text } from '../src/parts/VirtualDomHelpers/VirtualDomHelpers.ts'

const getLinkNode = (href: string): unknown => {
  return {
    childCount: 1,
    className: ClassNames.Link,
    href,
    onClick: DomEventListenerFunctions.HandleResourceLinkClick,
    rel: 'noopener noreferrer',
    target: '_blank',
    type: VirtualDomElements.A,
  }
}

test('renders a plain value as text', () => {
  expect(getSecurityValueVirtualDom(['Yes'])).toStrictEqual([
    { childCount: 1, className: ClassNames.SecurityDefinitionListValue, type: VirtualDomElements.Dd },
    text('Yes'),
  ])
})

test('renders an https url as a link', () => {
  expect(getSecurityValueVirtualDom(['https://registry.npmjs.org'])).toStrictEqual([
    { childCount: 1, className: ClassNames.SecurityDefinitionListValue, type: VirtualDomElements.Dd },
    getLinkNode('https://registry.npmjs.org'),
    text('https://registry.npmjs.org'),
  ])
})

test('renders only https urls as links in a list of values', () => {
  expect(getSecurityValueVirtualDom(['https://a.example.com', 'wss://socket.example.com', 'https://b.example.com'])).toStrictEqual([
    { childCount: 5, className: ClassNames.SecurityDefinitionListValue, type: VirtualDomElements.Dd },
    getLinkNode('https://a.example.com'),
    text('https://a.example.com'),
    text(', '),
    text('wss://socket.example.com'),
    text(', '),
    getLinkNode('https://b.example.com'),
    text('https://b.example.com'),
  ])
})

// domutils 4 fixes several security advisories but drops seven helpers that
// cheerio 1.x (through css-select 5) still calls. This adds them back.
// Delete this folder and its package.json override once cheerio supports domutils 4.
export * from 'domutils-next'

export const isTag = (node) => node.type === 'tag' || node.type === 'script' || node.type === 'style'
export const isCDATA = (node) => node.type === 'cdata'
export const isText = (node) => node.type === 'text'
export const isComment = (node) => node.type === 'comment'
export const isDocument = (node) => node.type === 'root'
export const hasChildren = (node) => Object.prototype.hasOwnProperty.call(node, 'children')
export const findOneChild = (test, nodes) => nodes.find(test)

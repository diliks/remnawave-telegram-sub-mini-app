import { DrawerOverlay } from '@mantine/core'
// eslint-disable-next-line import/no-anonymous-default-export
export default {
    DrawerOverlay: DrawerOverlay.extend({
        defaultProps: {
            backgroundOpacity: 0.5,
            blur: 2
        }
    })
}

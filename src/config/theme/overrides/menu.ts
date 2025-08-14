import { Menu } from '@mantine/core'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    Menu: Menu.extend({
        defaultProps: {
            shadow: 'md',
            withArrow: true,
            transitionProps: { transition: 'scale', duration: 200 }
        }
    })
}

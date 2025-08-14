import { ActionIcon, Button } from '@mantine/core'
// eslint-disable-next-line import/no-anonymous-default-export
export default {
    ActionIcon: ActionIcon.extend({
        defaultProps: {
            radius: 'lg',
            variant: 'outline'
        }
    }),
    Button: Button.extend({
        defaultProps: {
            radius: 'lg',
            variant: 'outline'
        }
    })
}

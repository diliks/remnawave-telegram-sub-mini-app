import { Card } from '@mantine/core'

import classes from './card.module.css'

// eslint-disable-next-line import/no-anonymous-default-export
export default {
    Card: Card.extend({
        classNames: classes,
        defaultProps: {
            radius: 'md',
            withBorder: true
        }
    })
}

import { OneToMany } from "../../../../../src"
import { Entity } from "../../../../../src/decorator/entity/Entity"
import { Column } from "../../../../../src/decorator/columns/Column"
import { PrimaryColumn } from "../../../../../src/decorator/columns/PrimaryColumn"
import { PostLike } from "./PostLike"

@Entity()
export class Post {
    @PrimaryColumn()
    id: number

    @Column()
    counter: number

    @OneToMany(() => PostLike, (like) => like.post, {
        eager: true,
        cascade: true,
    })
    likes: PostLike[]
}

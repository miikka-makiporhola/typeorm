import { ManyToOne } from "../../../../../src"
import { Column } from "../../../../../src/decorator/columns/Column"
import { PrimaryColumn } from "../../../../../src/decorator/columns/PrimaryColumn"
import { Entity } from "../../../../../src/decorator/entity/Entity"
import { Post } from "./Post"

@Entity()
export class PostLike {
    @PrimaryColumn()
    id: number

    @Column()
    userId: number

    @ManyToOne(() => Post, (post) => post.likes)
    post?: Post
}

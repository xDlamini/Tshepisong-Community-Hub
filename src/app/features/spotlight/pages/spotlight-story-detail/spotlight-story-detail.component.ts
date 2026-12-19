
import { Component, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SPOTLIGHT_STORIES } from '../../data/spotlight-stories.data';
import { SpotlightStory } from '../../models/spotlight-story.model';

@Component({
    selector: 'app-spotlight-story-detail',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './spotlight-story-detail.component.html',
    styleUrls: ['./spotlight-story-detail.component.css']
})
export class SpotlightStoryDetailComponent {
    private route = inject(ActivatedRoute);

    readonly story: SpotlightStory | undefined;

    constructor() {
        const slug = this.route.snapshot.paramMap.get('slug');

        this.story = SPOTLIGHT_STORIES.find(
            item => item.slug === slug
        );
    }
}
